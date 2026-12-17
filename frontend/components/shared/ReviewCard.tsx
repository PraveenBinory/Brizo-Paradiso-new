import { Quote, Star } from "lucide-react";

import type { Review } from "@/data/reviews";
import { headingFont } from "@/lib/fonts";

interface ReviewCardProps {
  review: Review;
}

export default function ReviewCard({ review }: ReviewCardProps) {
  return (
    <article
      className="
        flex min-h-[280px] flex-col
        items-center justify-center
        px-12 py-8 text-center
        md:min-h-[320px] md:px-20 md:py-10
      "
    >
      {/* Quotation icon */}
      <Quote
        aria-hidden="true"
        strokeWidth={2}
        className="
          mb-5 size-9
          text-[#C4A77D] fill-[#C4A77D]
          md:size-10
        "
      />

      {/* Review content */}
      <blockquote
        tabIndex={0}
        className={`
          ${headingFont.className}
          max-h-[220px] w-full max-w-3xl
          overflow-y-auto px-2
          text-lg font-normal not-italic
          leading-relaxed text-neutral-800
          md:max-h-[180px] md:text-xl
        `}
      >
        {review.comment}
      </blockquote>

      {/* Rating stars */}
     
      <div
    className="mt-6 flex items-center justify-center gap-2"
    aria-label={`${review.rating} out of 5 stars`}
    >
    {Array.from({ length: 5 }, (_, index) => (
        <Star
        key={index}
        aria-hidden="true"
        strokeWidth={2}
        className={`
            size-5 md:size-6
            ${
            index < review.rating
                ? "fill-[#C4A77D] text-[#C4A77D]"
                : "fill-transparent text-[#C4A77D]"
            }
        `}
        />
    ))}
    </div>

      {/* Reviewer name */}
      <p
        className="
          mt-5 text-sm font-semibold
          uppercase tracking-[0.12em]
          text-neutral-950
          md:text-base
        "
      >
        {review.name}
      </p>

      {/* Review platform */}
      <p
        className="
          mt-2 text-base font-medium
          uppercase tracking-wide
          text-neutral-950
        "
      >
        {review.guestType}
      </p>
    </article>
  );
}