import { Quote, Star } from "lucide-react";

import { bodyFont } from "@/lib/fonts";
import type { Review } from "@/data/reviews";

interface ReviewCardProps {
  review: Review;
}

export default function ReviewCard({
  review,
}: ReviewCardProps) {
  return (
    <article
      className={`
        ${bodyFont.className}
        relative flex h-[360px] flex-col
        items-center rounded-3xl
        border border-neutral-200/70
        bg-white px-6 py-7 text-center
        not-italic
        shadow-[0_8px_25px_rgba(0,0,0,0.05)]

        transition-all duration-500 ease-out
        hover:z-10
        hover:-translate-y-3
        hover:scale-[1.03]
        hover:border-[#C4A77D]
        hover:shadow-[0_18px_35px_rgba(0,0,0,0.12)]

        motion-reduce:transform-none
        motion-reduce:transition-none
      `}
    >

      {/* Quotation icon */}
      <Quote
        aria-hidden="true"
        strokeWidth={1.5}
        className="
          mb-5 size-9 shrink-0
          fill-[#C4A77D] text-[#C4A77D]
        "
      />

      {/* Review content - DM Sans */}
      <blockquote
        tabIndex={0}
        className="
          min-h-0 w-full flex-1
          overflow-y-auto px-2
          text-base font-normal not-italic
          leading-relaxed text-neutral-700
          md:text-[17px]
        "
      >
        {review.comment}
      </blockquote>

      {/* Rating stars */}
      <div
        className="mt-5 flex shrink-0 justify-center gap-1.5"
        aria-label={`${review.rating} out of 5 stars`}
      >
        {Array.from({ length: 5 }, (_, index) => (
          <Star
            key={index}
            aria-hidden="true"
            strokeWidth={1.5}
            className={`
              size-5
              ${
                index < review.rating
                  ? "fill-[#C4A77D] text-[#C4A77D]"
                  : "fill-transparent text-[#C4A77D]"
              }
            `}
          />
        ))}
      </div>

      {/* Reviewer name - DM Sans */}
      <p
        className="
          mt-4 text-sm font-medium not-italic
          uppercase tracking-[0.08em]
          text-neutral-950
        "
      >
        {review.name}
      </p>

      {/* Review platform - DM Sans */}
      <p
        className="
          mt-2 text-sm font-medium not-italic
          text-neutral-950
        "
      >
        {review.guestType}
      </p>

    </article>
  );
}