import Image from "next/image";

import {
  Waves,
  UtensilsCrossed,
  Sun,
  Laptop,
  Umbrella,
  Plane,
} from "lucide-react";

import { headingFont, bodyFont } from "@/lib/fonts";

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
      aria-label="Hotel amenities"
      className="bg-white pt-8 pb-20 md:pt-12 md:pb-28"
    >

      {/* Full-width amenities photograph */}
      <div className="w-full px-2 md:px-3">
        <div
          className="
            relative w-full
            overflow-hidden rounded-2xl
            aspect-[4/3]
            md:aspect-[16/7]
            lg:aspect-[2.4/1]
            md:rounded-3xl
          "
        >
          <Image
            src="/images/amenities.jpg"
            alt="Facilities at Brizo Paradiso Hotel"
            fill
            sizes="100vw"
            className="object-cover object-center"
          />
        </div>
      </div>

      {/* Amenities grid */}
      <div className="mx-auto mt-16 max-w-7xl px-6 md:mt-24">

        <div
          className="
            grid grid-cols-1
            gap-x-12 gap-y-16
            sm:grid-cols-2 lg:grid-cols-3
          "
        >
          {amenities.map(({ icon: Icon, title, description }) => (
            <article
              key={title}
              className="group flex flex-col items-center text-center"
            >

              {/* Amenity icon */}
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

              {/* Heading - EB Garamond */}
              <h3
                className={`
                  ${headingFont.className}
                  text-3xl font-normal not-italic
                  text-neutral-950
                  md:text-4xl
                `}
              >
                {title}
              </h3>

              {/* Description - DM Sans */}
              <p
                className={`
                  ${bodyFont.className}
                  mt-3 max-w-sm text-base
                  font-normal not-italic
                  leading-relaxed text-neutral-600
                  md:text-lg
                `}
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