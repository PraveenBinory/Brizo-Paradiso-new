"use client";

import { useEffect, useState } from "react";

import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
  type CarouselApi,
} from "@/components/ui/carousel";

import ReviewCard from "@/components/shared/ReviewCard";
import { headingFont } from "@/lib/fonts";
import { reviews } from "@/data/reviews";

export default function TestimonialsSection() {
  const [api, setApi] = useState<CarouselApi>();

  // Automatic review transition
  useEffect(() => {
    if (!api) return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    );

    if (reducedMotion.matches) return;

    const timer = window.setInterval(() => {
      api.scrollNext();
    }, 30000);

    return () => window.clearInterval(timer);
  }, [api]);

  return (
    <section
      id="testimonials"
      aria-labelledby="testimonials-heading"
      className="bg-cream px-6 py-20 md:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-7xl">

        {/* Section heading */}
        <div className="mx-auto max-w-5xl text-center">
          <p
            className="
              mb-5 text-sm font-semibold
              uppercase tracking-[0.2em]
              text-brand
            "
          >
            Testimonials
          </p>

          <h2
            id="testimonials-heading"
            className={`
              ${headingFont.className}
              text-5xl leading-tight
              text-neutral-950
              md:text-6xl lg:text-7xl
            `}
          >
            Memorable Stays,{" "}
            <span className="italic">
              Meaningful Experiences
            </span>
          </h2>
        </div>

        {/* Review carousel */}
        <div
          className="
            mx-auto mt-14 max-w-4xl
            rounded-3xl bg-white
            shadow-[0_25px_60px_-30px_rgba(0,0,0,0.18)]
          "
        >
          <Carousel
            setApi={setApi}
            opts={{
              align: "start",
              loop: true,
            }}
            className="relative w-full"
          >
            <CarouselContent className="ml-0">
              {reviews.map((review) => (
                <CarouselItem
                  key={review.id}
                  className="pl-0"
                >
                  <ReviewCard review={review} />
                </CarouselItem>
              ))}
            </CarouselContent>

            {/* Previous review */}
            <CarouselPrevious
              className="
                left-3 size-10 rounded-full
                border-neutral-400 bg-white
                text-neutral-950
                hover:border-brand hover:bg-brand
                md:left-6 md:size-12
              "
            />

            {/* Next review */}
            <CarouselNext
              className="
                right-3 size-10 rounded-full
                border-neutral-400 bg-white
                text-neutral-950
                hover:border-brand hover:bg-brand
                md:right-6 md:size-12
              "
            />
          </Carousel>
        </div>
      </div>
    </section>
  );
}