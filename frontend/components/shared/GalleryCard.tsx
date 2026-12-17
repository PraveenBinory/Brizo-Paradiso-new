import Image from "next/image";

import type { GalleryImage } from "@/data/gallery";

interface GalleryCardProps {
  image: GalleryImage;
  featured?: boolean;
}

export default function GalleryCard({
  image,
  featured = false,
}: GalleryCardProps) {
  return (
    <figure
      className={`
        group overflow-hidden
        ${featured ? "md:col-span-2" : ""}
      `}
    >
      {/* Gallery image */}
      <div
        className={`
          relative overflow-hidden rounded-2xl
          ${
            featured
                ? "h-[220px] md:h-[320px] lg:h-[360px]"
                : "h-[180px] md:h-[220px] lg:h-[240px]"
            }
        `}
      >
        <Image
          src={image.image}
          alt={image.alt}
          fill
          sizes={
            featured
              ? "(max-width: 768px) 100vw, 1280px"
              : "(max-width: 768px) 100vw, 640px"
          }
          className="
            object-cover
            transition-transform duration-700 ease-out
            group-hover:scale-105
            motion-reduce:transform-none
          "
        />
      </div>

      {/* Image caption */}
      <figcaption
        className="
          mt-4 flex items-center gap-3
          text-xs font-medium uppercase
          tracking-[0.15em] text-white
          md:text-sm
        "
      >
        <span
          aria-hidden="true"
          className="h-px w-6 bg-brand"
        />

        {image.title}
      </figcaption>
    </figure>
  );
}