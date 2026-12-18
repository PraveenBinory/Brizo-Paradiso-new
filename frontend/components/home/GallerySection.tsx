import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import { buttonVariants } from "@/components/ui/button";
import GalleryCard from "@/components/shared/GalleryCard";
import { galleryImages } from "@/data/gallery";
import { headingFont, bodyFont } from "@/lib/fonts";

export default function GallerySection() {
  return (
    <section
      id="gallery"
      aria-labelledby="gallery-heading"
      className="bg-cream"
    >
      <div
        className="
          rounded-3xl bg-gallery
          px-6 py-12
          md:px-12 md:py-16
          lg:py-20
        "
      >
        <div className="mx-auto max-w-7xl">

          {/* Section heading - EB Garamond */}
          <h2
            id="gallery-heading"
            className={`
              ${headingFont.className}
              mx-auto max-w-4xl text-center
              text-4xl font-normal not-italic
              leading-[1.15] text-cream
              md:text-5xl lg:text-6xl
            `}
          >
            A Glimpse Into Brizo Paradiso
          </h2>

          {/* Photo gallery */}
          <div
            className="
              mt-8 grid grid-cols-1
              gap-x-4 gap-y-5
              md:mt-10 md:grid-cols-2
            "
          >
            {galleryImages.map((image, index) => (
              <GalleryCard
                key={image.id}
                image={image}
                featured={index === 0}
              />
            ))}
          </div>

          {/* View full gallery button - DM Sans */}
          <div className="mt-14 flex justify-center">
            <Link
              href="/gallery"
              className={buttonVariants({
                variant: "outline",
                className: `
                  ${bodyFont.className}
                  group h-12 rounded-full
                  border-white/60 bg-transparent
                  px-7 text-base font-medium not-italic
                  text-white
                  transition-colors duration-300
                  hover:border-hover hover:bg-hover
                  hover:text-neutral-950
                `,
              })}
            >
              View Full Gallery

              <ArrowUpRight
                className="
                  ml-2 size-5 text-hover
                  transition-all duration-300
                  group-hover:-translate-y-1
                  group-hover:translate-x-1
                  group-hover:text-neutral-950
                "
              />
            </Link>
          </div>

        </div>
      </div>
    </section>
  );
}