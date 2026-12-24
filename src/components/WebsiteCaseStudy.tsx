import Image from "next/image";
import { ChevronDown, ExternalLink } from "lucide-react";
import type { CaseStudy } from "@/lib/portfolio";
import type { Review } from "@/lib/testimonials";
import ProjectReview from "./ProjectReview";

interface WebsiteCaseStudyProps {
  study: CaseStudy;
  cover: NonNullable<CaseStudy["cover"]>;
  review?: Review;
  expanded: boolean;
  onToggle: () => void;
  className: string;
}

export default function WebsiteCaseStudy({
  study, cover, review, expanded, onToggle, className,
}: WebsiteCaseStudyProps) {
  const detailsId = `details-${study.sysCode.toLowerCase()}`;
  return (
    <article
      aria-labelledby={`title-${study.sysCode}`}
      className={`${className} flex flex-col overflow-hidden rounded-2xl border bg-paper shadow-xs transition-colors ${expanded ? "border-accent" : "border-rule hover:border-accent"}`}
    >
      <div data-motion="media" className="relative h-44 shrink-0 overflow-hidden bg-paper-2 sm:h-48">
        <Image
          src={cover.src}
          alt={cover.alt}
          fill
          sizes="(max-width: 767px) 90vw, (max-width: 1280px) 50vw, 620px"
          className="object-cover"
        />
      </div>
      <div className="flex flex-1 flex-col gap-4 p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-2 text-[11px]">
          <span className="font-mono font-bold tracking-wider text-accent">{study.sector}</span>
          <span className="font-medium text-muted">{cover.location}</span>
        </div>
        <div>
          <h3 id={`title-${study.sysCode}`} className="font-display text-xl leading-tight font-bold tracking-tight text-ink sm:text-2xl">
            {study.title}
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-ink-2">{study.tagline}</p>
        </div>
        <div className="mt-auto flex flex-wrap items-center justify-between gap-2 border-t border-rule pt-4 text-xs text-muted">
          <dl className="flex flex-wrap gap-x-4 gap-y-1">
            {study.highlightMetrics?.map(({ value, label }) => (
              <div key={label} className="flex items-baseline gap-1.5">
                <dt>{label}</dt>
                <dd className="order-first font-mono text-base font-bold text-ink">{value}</dd>
              </div>
            ))}
          </dl>
          {review && !expanded && <ProjectReview review={review} compact />}
        </div>
        <div className="flex flex-wrap items-center gap-3 text-xs font-bold">
          <button
            type="button"
            aria-expanded={expanded}
            aria-controls={detailsId}
            onClick={onToggle}
            className="inline-flex min-h-11 flex-1 cursor-pointer items-center justify-center gap-2 rounded-xl bg-ink px-3 whitespace-nowrap text-white transition-colors hover:bg-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
          >
            {expanded ? "Close case study" : "Read case study"}
            <span className="sr-only"> for {study.title}</span>
            <ChevronDown aria-hidden="true" className={`size-4 text-accent-mint ${expanded ? "rotate-180" : ""}`} />
          </button>
          {study.url && (
            <a
              href={study.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center justify-center gap-1.5 rounded-xl px-2 text-accent hover:underline focus-visible:outline-accent"
            >
              Visit website<span className="sr-only"> for {study.title} (opens in a new tab)</span>
              <ExternalLink aria-hidden="true" className="size-3.5" />
            </a>
          )}
        </div>
      </div>
      <div id={detailsId} hidden={!expanded} className="space-y-5 border-t border-rule bg-paper-2 p-5 text-sm leading-relaxed text-ink-2 sm:p-6">
        <div>
          <h4 className="mb-1 font-bold text-ink">The challenge</h4>
          <p>{study.problem}</p>
        </div>
        <div>
          <h4 className="mb-1 font-bold text-ink">What we built</h4>
          <p>{study.whatWeBuilt}</p>
        </div>
        <div>
          <h4 className="mb-2 font-bold text-ink">How a customer requests a quote</h4>
          <ol className="list-decimal space-y-2 pl-5 marker:font-mono marker:font-bold marker:text-accent">
            {study.keyFeatures.map((step) => <li key={step} className="pl-1">{step}</li>)}
          </ol>
        </div>
        <div>
          <h4 className="mb-1 font-bold text-ink">The result</h4>
          <p>{study.deliveredFunctionality}</p>
        </div>
        {review && <ProjectReview review={review} />}
        <ul className="flex flex-wrap gap-1.5" aria-label="Technologies used">
          {study.techBadges.map((badge) => (
            <li key={badge} className="rounded bg-paper-3 px-2 py-1 font-mono text-[11px]">{badge}</li>
          ))}
        </ul>
      </div>
    </article>
  );
}
