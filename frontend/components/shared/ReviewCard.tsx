import { Quote, Star } from "lucide-react";

import { headingFont } from "@/lib/fonts";
import type { Review } from "@/data/reviews";

interface ReviewCardProps {
  review: Review;
}

export default function ReviewCard({
  review,
}: ReviewCardProps) {
  return (
    <article
      className="
        flex min-h-[380px] flex-col
        items-center justify-center
        px-12 py-12 text-center
        md:min-h-[420px] md:px-24
      "
    >
      {/* Quotation icon */}
      <Quote
        aria-hidden="true"
        strokeWidth={1.5}
        className="mb-8 size-12 text-brand"
      />

      {/* Guest review */}
      <blockquote
        className={`
          ${headingFont.className}
          max-w-3xl text-2xl
          leading-snug text-neutral-950
          md:text-3xl lg:text-4xl
        `}
      >
        {review.comment}
      </blockquote>

      {/* Star rating */}
      <div
        aria-label={`${review.rating} out of 5 stars`}
        className="mt-8 flex items-center gap-2"
      >
        {Array.from({ length: 5 }, (_, index) => (
          <Star
            key={index}
            aria-hidden="true"
            strokeWidth={1.5}
            className={
              index < review.rating
                ? "size-5 text-brand"
                : "size-5 text-neutral-300"
            }
          />
        ))}
      </div>

      {/* Guest name */}
      <p
        className="
          mt-5 text-sm font-semibold
          uppercase tracking-[0.2em]
          text-neutral-950
        "
      >
        {review.name}
      </p>

      {/* Guest type */}
      <p
        className="
          mt-2 text-xs font-medium
          uppercase tracking-widest
          text-neutral-500
        "
      >
        {review.guestType}
      </p>
    </article>
  );
}