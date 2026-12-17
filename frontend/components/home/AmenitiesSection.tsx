import Image from "next/image";
import {
  Waves,
  UtensilsCrossed,
  Sun,
  Laptop,
  Umbrella,
  Plane,
} from "lucide-react";

import { headingFont } from "@/lib/fonts";

const amenities = [
  {
    icon: Waves,
    title: "Swimming Pool",
    description:
      "Relax and refresh in our sparkling swimming pool.",
  },
  {
    icon: UtensilsCrossed,
    title: "Restaurant",
    description:
      "Enjoy authentic cuisine freshly prepared by our talented chef.",
  },
  {
    icon: Sun,
    title: "Rooftop Sun Terrace",
    description:
      "Unwind and enjoy the tropical sunshine in a peaceful setting.",
  },
  {
    icon: Laptop,
    title: "Coworking Space",
    description:
      "A comfortable environment to combine productivity and relaxation.",
  },
  {
    icon: Umbrella,
    title: "Nearby Beaches",
    description:
      "Enjoy easy access to the beautiful Madiha and Polhena beaches.",
  },
  {
    icon: Plane,
    title: "Airport Pick-up & Drop-off",
    description:
      "Enjoy convenient airport transfers for a hassle-free journey.",
  },
];

export default function AmenitiesSection() {
  return (
    <section
      id="amenities"
      aria-labelledby="amenities-heading"
      className="bg-white px-6 py-20 md:py-28"
    >
      <div className="mx-auto max-w-7xl">

        {/* Amenities background photograph */}
        <div
          className="
            relative aspect-[4/3] w-full
            overflow-hidden rounded-3xl
            md:aspect-[16/7]
          "
        >
          <Image
            src="/images/amenities.jpg"
            alt="Facilities at Brizo Paradiso Hotel"
            fill
            sizes="(min-width: 1280px) 1280px, 100vw"
            className="object-cover"
          />
        </div>

        {/* Amenities grid */}
        <div
          className="
            mt-16 grid grid-cols-1
            gap-x-12 gap-y-16
            sm:grid-cols-2 lg:grid-cols-3
          "
        >
          {amenities.map(({ icon: Icon, title, description }) => (
            <article
              key={title}
              className="group flex flex-col items-center text-center"
            >
              <Icon
                aria-hidden="true"
                strokeWidth={1.5}
                className="
                  mb-5 size-12 text-brand
                  transition-transform duration-300
                  group-hover:-translate-y-2
                  motion-reduce:transform-none
                  motion-reduce:transition-none
                "
              />

              <h3
                className={`
                  ${headingFont.className}
                  text-3xl text-neutral-950
                  md:text-4xl
                `}
              >
                {title}
              </h3>

              <p
                className="
                  mt-3 max-w-sm text-base
                  leading-relaxed text-neutral-600
                  md:text-lg
                "
              >
                {description}
              </p>
            </article>
          ))}
        </div>

      </div>
    </section>
  );
}