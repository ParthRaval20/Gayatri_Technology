import type { Review } from "@/lib/testimonials";
import ReviewStars from "./ReviewStars";

export default function ProjectReview({ review, compact = false }: { review: Review; compact?: boolean }) {
  if (compact) {
    return (
      <span className="flex min-w-0 items-center gap-1.5 pr-2" title={`${review.name} on Google`}>
        <span className="truncate" dir="auto">{review.name}</span>
        <ReviewStars rating={review.rating} />
      </span>
    );
  }

  return (
    <div className="space-y-1.5 rounded-xl border border-current/10 p-3 text-xs">
      <div className="flex flex-wrap items-center justify-between gap-1.5">
        <span className="font-bold wrap-anywhere" dir="auto">{review.name}</span>
        <ReviewStars rating={review.rating} />
      </div>
      <span className="block text-[11px]">Google review</span>
      {review.comment && <blockquote dir="auto" className="whitespace-pre-line leading-relaxed wrap-anywhere">{review.comment}</blockquote>}
    </div>
  );
}
