import { setTimeout as delay } from "node:timers/promises";
import { z } from "zod";
import type { Review } from "./testimonials";

const credentials = z.object({
  clientId: z.string().trim().min(1),
  clientSecret: z.string().trim().min(1),
  refreshToken: z.string().trim().min(1),
  accountId: z.string().trim().regex(/^\d+$/),
  locationId: z.string().trim().regex(/^\d+$/),
});

const stars = { ONE: 1, TWO: 2, THREE: 3, FOUR: 4, FIVE: 5 } as const;
const tokenSchema = z.object({ access_token: z.string().min(1) });
const reviewSchema = z.object({
  reviewId: z.string().min(1),
  reviewer: z.object({
    displayName: z.string().trim().optional(),
    isAnonymous: z.boolean().optional(),
  }),
  starRating: z.enum(Object.keys(stars) as (keyof typeof stars)[]),
  comment: z.string().optional(),
});

const pageSchema = z.object({
  reviews: z.array(reviewSchema).optional(),
  nextPageToken: z.string().optional(),
  totalReviewCount: z.number().int().nonnegative().optional(),
}).refine(page => page.reviews !== undefined || page.totalReviewCount === 0);

const SYNC_TIMEOUT_MS = 12_000;
const REQUEST_TIMEOUT_MS = 4_000;
const MAX_ATTEMPTS = 3;
const BACKOFF_MS = 250;
const PAGE_SIZE = 50;

export class ReviewSyncError extends Error {}

async function requestJson(url: URL, init: RequestInit, signal: AbortSignal) {
  const attempts = init.method === "GET" ? MAX_ATTEMPTS : 1;
  for (let attempt = 0; attempt < attempts; attempt++) {
    if (attempt > 0) await delay(BACKOFF_MS * 2 ** (attempt - 1), undefined, { signal });

    const response = await fetch(url, {
      ...init,
      redirect: "error",
      cache: "no-store",
      signal: AbortSignal.any([signal, AbortSignal.timeout(REQUEST_TIMEOUT_MS)]),
    }).catch(() => null);

    if (response?.ok) return (await response.json()) as unknown;
    if (!response) continue;
    await response.body?.cancel();
    if (response.status === 401 || response.status === 403 || response.status === 400) {
      throw new ReviewSyncError("Check Google authorization, API access and location settings.");
    }
    if (response.status < 500 && response.status !== 429) break;
  }
  throw new ReviewSyncError("Google review service unavailable.");
}

export async function fetchGoogleReviews(settings: unknown): Promise<Review[]> {
  const config = credentials.safeParse(settings);
  if (!config.success) throw new ReviewSyncError("Incomplete Google review settings.");

  const { clientId, clientSecret, refreshToken, accountId, locationId } = config.data;
  const signal = AbortSignal.timeout(SYNC_TIMEOUT_MS);
  const token = await requestJson(new URL("https://oauth2.googleapis.com/token"), {
    method: "POST",
    body: new URLSearchParams({
      grant_type: "refresh_token",
      client_id: clientId,
      client_secret: clientSecret,
      refresh_token: refreshToken,
    }),
  }, signal);
  const { access_token } = tokenSchema.parse(token);

  const url = new URL(`https://mybusiness.googleapis.com/v4/accounts/${accountId}/locations/${locationId}/reviews`);
  url.searchParams.set("pageSize", String(PAGE_SIZE));
  url.searchParams.set("orderBy", "updateTime desc");

  const reviews = new Map<string, Review>();
  const seenTokens = new Set<string>();
  while (!signal.aborted) {
    const page = pageSchema.parse(await requestJson(url, {
      method: "GET",
      headers: { Authorization: `Bearer ${access_token}` },
    }, signal));

    for (const { reviewId, reviewer, starRating, comment } of page.reviews ?? []) {
      if (reviews.has(reviewId)) continue;
      reviews.set(reviewId, {
        id: reviewId,
        name: reviewer.isAnonymous || !reviewer.displayName ? "Anonymous" : reviewer.displayName,
        rating: stars[starRating],
        comment: comment?.trim() || undefined,
      });
    }

    if (!page.nextPageToken) return [...reviews.values()];
    if (seenTokens.has(page.nextPageToken)) break;
    seenTokens.add(page.nextPageToken);
    url.searchParams.set("pageToken", page.nextPageToken);
  }
  throw new ReviewSyncError("Google review sync could not finish.");
}
