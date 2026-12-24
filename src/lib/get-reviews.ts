import "server-only";

import { fetchGoogleReviews, ReviewSyncError } from "./google-business";
import { matchProjects, type Review, type ReviewFeed } from "./testimonials";

// Public Google Maps selections checked on 23 December 2026. A successful
// sync replaces these entirely, so edits and removals are respected.
const selectedReviews: Review[] = [
  {
    id: "vedant",
    name: "JV",
    rating: 5,
    comment: "Perfectly developed my company website as required, using international-standard tools. Very knowledgeable team.",
  },
  { id: "steel-web", name: "Raval Vaibhav", rating: 5 },
  { id: "steel-app", name: "kaushik raval", rating: 5 },
  { id: "jack", name: "Jack Pandya", rating: 5, comment: "Great work" },
  { id: "brijesh", name: "Brijesh Sanchaniya", rating: 5 },
];

export async function getReviews(): Promise<ReviewFeed> {
  const settings = {
    clientId: process.env.GOOGLE_BUSINESS_CLIENT_ID,
    clientSecret: process.env.GOOGLE_BUSINESS_CLIENT_SECRET,
    refreshToken: process.env.GOOGLE_BUSINESS_REFRESH_TOKEN,
    accountId: process.env.GOOGLE_BUSINESS_ACCOUNT_ID,
    locationId: process.env.GOOGLE_BUSINESS_LOCATION_ID,
  };

  if (!Object.values(settings).some(Boolean)) {
    return { status: "selected", reviews: matchProjects(selectedReviews) };
  }

  try {
    const reviews = await fetchGoogleReviews(settings);
    return { status: "synced", reviews: matchProjects(reviews) };
  } catch (error) {
    // Never log Google's response, request headers, tokens, or customer text.
    console.warn(error instanceof ReviewSyncError ? error.message : "Could not read Google reviews.");
    return { status: "unavailable", reviews: [] };
  }
}
