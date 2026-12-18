import Image from "next/image";
import CtaLink from "@/components/shared/CtaLink";
import { headingFont, bodyFont } from "@/lib/fonts";

export default function AboutSection() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="bg-cream px-6 py-16 md:py-24"
    >
      <div
        className="
          mx-auto grid max-w-7xl items-center
          gap-10 lg:grid-cols-2 lg:gap-20
        "
      >
        {/* Left side image */}
        <div
          className="
            relative h-[320px] w-full
            overflow-hidden rounded-3xl
            md:h-[440px] lg:h-[500px]
          "
        >
          <Image
            src="/images/about.jpg"
            alt="Brizo Paradiso boutique hotel"
            fill
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover object-center"
          />
        </div>

        {/* Right side content */}
        <div>

          {/* Heading - EB Garamond */}
          <h2
            id="about-heading"
            className={`
              ${headingFont.className}
              text-4xl font-normal not-italic
              leading-[1.2] tracking-tight
              text-neutral-950
              md:text-5xl lg:text-6xl
            `}
          >
            Hello from Brizo Paradiso Hotel
          </h2>

          {/* Description - DM Sans */}
          <div
            className={`
              ${bodyFont.className}
              mt-7 space-y-5 text-lg
              font-normal not-italic
              leading-relaxed text-neutral-600
              md:text-xl
            `}
          >
            <p>
              A charming boutique retreat, just 300 metres
              from Madiha Beach and 600 metres from the
              pristine Polhena Beach.
            </p>

            <p>
              Our intimate seven-room hotel combines
              personalised hospitality, authentic local
              cuisine and relaxing spaces for a memorable
              coastal stay.
            </p>
          </div>

          {/* Button - DM Sans */}
          <div className="mt-8">
            <CtaLink
              href="/about"
              className={`
                ${bodyFont.className}
                font-medium not-italic
              `}
            >
              View Full About Us
            </CtaLink>
          </div>

        </div>
      </div>
    </section>
  );
}