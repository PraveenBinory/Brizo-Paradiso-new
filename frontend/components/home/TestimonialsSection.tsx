"use client";

import { useState } from "react";
import AutoScroll from "embla-carousel-auto-scroll";

import {
  Carousel,
  CarouselContent,
  CarouselItem,
} from "@/components/ui/carousel";

import ReviewCard from "@/components/shared/ReviewCard";
import { headingFont } from "@/lib/fonts";
import { reviews } from "@/data/reviews";

export default function TestimonialsSection() {
  const [autoScroll] = useState(() =>
    AutoScroll({
      speed: 0.8,
      startDelay: 0,
      direction: "forward",
      playOnInit: true,
      stopOnInteraction: false,
      stopOnMouseEnter: true,
      stopOnFocusIn: true,

      breakpoints: {
        "(prefers-reduced-motion: reduce)": {
          active: false,
        },
        "(hover: none)": {
          active: false,
        },
      },
    })
  );

  return (
    <section
      id="testimonials"
      aria-labelledby="testimonials-heading"
      className="
        overflow-hidden bg-cream
        px-4 pt-16 pb-8 md:pt-24 md:pb-12
      "
    >
      {/* Section heading - EB Garamond */}
      <div className="mx-auto max-w-5xl px-6 text-center">
        <h2
          id="testimonials-heading"
          className={`
            ${headingFont.className}
            text-4xl font-normal not-italic
            leading-[1.15] text-neutral-950
            md:text-5xl lg:text-6xl
          `}
        >
          Memorable Stays, Meaningful Experiences
        </h2>
      </div>

      {/* Moving review cards */}
      <div className="mt-10 w-full">
        <Carousel
          plugins={[autoScroll]}
          opts={{
            align: "start",
            loop: true,
            dragFree: true,
          }}
          className="relative w-full"
        >
          <CarouselContent className="ml-0 py-8">
            {reviews.map((review) => (
              <CarouselItem
                key={review.id}
                className="
                  basis-full px-3
                  sm:basis-1/2
                  lg:basis-1/3
                "
              >
                <ReviewCard review={review} />
              </CarouselItem>
            ))}
          </CarouselContent>
        </Carousel>
      </div>
    </section>
  );
}