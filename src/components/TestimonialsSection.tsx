"use client";

import { useState } from "react";
import { ArrowRight, ArrowUpRight, ChevronDown } from "lucide-react";
import { getCaseStudyBySysCode } from "@/lib/portfolio";
import {
  clientProjects,
  googleReviewsUrl,
  type ClientProject,
  type Review,
  type ReviewFeed,
} from "@/lib/testimonials";
import ReviewStars from "./ReviewStars";

const REVIEWS_PER_PAGE = 3;
const PREVIEW_CHARACTERS = 240;
const PREVIEW_LINES = 4;

function ReviewCard({ review }: { review: Review }) {
  const [expanded, setExpanded] = useState(false);
  const { name, project, comment, rating } = review;
  const initials = name.split(/\s+/).slice(0, 2).map((part) => Array.from(part)[0]).join("");
  const canExpand = comment && (comment.length > PREVIEW_CHARACTERS || comment.split("\n").length > PREVIEW_LINES);
  const caseStudy = project && getCaseStudyBySysCode(project);

  return (
    <li className="flex min-w-0 flex-col items-start rounded-2xl border border-rule bg-paper p-5 shadow-xs sm:p-6">
      <div className="flex items-center gap-3">
        <span aria-hidden="true" className="grid size-11 shrink-0 place-items-center rounded-full bg-accent-subtle font-bold uppercase text-ink">
          {name.length <= 2 ? name : initials}
        </span>
        <div className="min-w-0">
          <h3 className="font-display text-base font-bold text-ink wrap-anywhere" dir="auto">{name}</h3>
          {project && <p className="mt-1 text-xs font-medium text-muted">{clientProjects[project]}</p>}
        </div>
      </div>
      <div className="mt-5 flex items-center gap-2 text-base">
        <ReviewStars rating={rating} />
        <span className="text-xs text-muted">Google</span>
      </div>
      {comment && (
        <blockquote
          dir="auto"
          className={`mt-3 whitespace-pre-line text-sm leading-relaxed text-ink-2 wrap-anywhere ${canExpand && !expanded ? "line-clamp-4" : ""}`}
        >
          {comment}
        </blockquote>
      )}
      {canExpand && (
        <button
          type="button"
          aria-expanded={expanded}
          onClick={() => setExpanded(!expanded)}
          className="min-h-11 cursor-pointer text-sm font-bold text-accent hover:underline"
        >
          {expanded ? "Show less" : "Read full review"}
        </button>
      )}
      {caseStudy && (
        <a
          href={`/portfolio?project=${caseStudy.sysCode.toLowerCase()}#portfolio`}
          aria-label={`View case study for ${caseStudy.title}`}
          className="mt-auto inline-flex min-h-11 items-center gap-1.5 pt-3 text-sm font-bold text-accent hover:underline"
        >
          View case study <ArrowRight className="size-4" aria-hidden="true" />
        </a>
      )}
    </li>
  );
}

export default function TestimonialsSection({ feed }: { feed: ReviewFeed }) {
  const { reviews, status } = feed;
  const [filter, setFilter] = useState<ClientProject | "all">("all");
  const [limit, setLimit] = useState(REVIEWS_PER_PAGE);
  const projects = [...new Set(reviews.flatMap(({ project }) => project ? [project] : []))];
  const filtered = filter === "all" ? reviews : reviews.filter((item) => item.project === filter);
  const filters: (ClientProject | "all")[] = ["all", ...projects];

  return (
    <section id="testimonials" aria-labelledby="testimonials-heading" className="border-y border-rule bg-paper-2 py-14 sm:py-20">
      <div className="screen-container">
        <div data-motion="rise" className="mb-7 flex flex-wrap items-end justify-between gap-x-6 gap-y-2">
          <div>
            <span className="mb-2 block font-mono text-xs font-bold uppercase tracking-wider text-accent">
              {status === "selected" ? "Selected Google reviews" : "Google reviews"}
            </span>
            <h2 id="testimonials-heading" className="font-display text-[length:var(--text-section)] leading-tight font-bold tracking-tight text-ink">
              What our clients say
            </h2>
          </div>
          <a
            href={googleReviewsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 items-center gap-1.5 text-sm font-bold text-accent hover:underline"
          >
            All reviews on Google Maps <ArrowUpRight className="size-4" aria-hidden="true" />
          </a>
        </div>

        {projects.length > 0 && (
          <div className="mb-5 flex flex-wrap gap-2" role="group" aria-label="Filter reviews by project">
            {filters.map((code) => (
              <button
                key={code}
                type="button"
                aria-pressed={filter === code}
                onClick={() => { setFilter(code); setLimit(REVIEWS_PER_PAGE); }}
                className="min-h-11 cursor-pointer rounded-full border border-rule bg-paper px-4 text-xs font-semibold text-ink-2 hover:border-accent aria-pressed:border-ink aria-pressed:bg-ink aria-pressed:text-white"
              >
                {code === "all" ? "All projects" : clientProjects[code]}
              </button>
            ))}
          </div>
        )}

        {!filtered.length ? (
          <p className="text-sm text-muted" role="status">
            {status === "unavailable" ? "Reviews are temporarily unavailable here. You can still read them on Google Maps." : "No Google reviews yet."}
          </p>
        ) : (
          <ul data-motion="cards" className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
            {filtered.slice(0, limit).map((review) => <ReviewCard key={review.id} review={review} />)}
          </ul>
        )}
        <span role="status" className="sr-only">Showing {Math.min(limit, filtered.length)} of {filtered.length} reviews</span>
        {filtered.length > limit && (
          <button
            type="button"
            onClick={() => setLimit(limit + REVIEWS_PER_PAGE)}
            className="mx-auto mt-6 flex min-h-11 cursor-pointer items-center gap-2 rounded-full border border-rule bg-paper px-5 text-sm font-bold text-ink hover:border-accent"
          >
            Show more reviews <ChevronDown className="size-4" aria-hidden="true" />
          </button>
        )}
      </div>
    </section>
  );
}
