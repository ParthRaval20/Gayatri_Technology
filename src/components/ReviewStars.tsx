import { Star } from "lucide-react";
import type { Review } from "@/lib/testimonials";

export default function ReviewStars({ rating }: Pick<Review, "rating">) {
  return (
    <span
      role="img"
      aria-label={`${rating} out of 5 stars`}
      className="inline-flex shrink-0 items-center gap-0.5"
    >
      {[1, 2, 3, 4, 5].map((star) => (
        <Star
          key={star}
          aria-hidden="true"
          className={star <= rating ? "size-[1em] fill-amber-400 text-amber-500" : "size-[1em] text-slate-400"}
        />
      ))}
    </span>
  );
}
