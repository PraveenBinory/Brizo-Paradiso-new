import Image from "next/image";
import CtaLink from "@/components/shared/CtaLink";
import { headingFont, bodyFont } from "@/lib/fonts";
import { Star } from "lucide-react";
import Link from "next/link";

export default function HeroSection() {
  return (
    <section
      id="home"
      aria-labelledby="hero-heading"
      className="
        relative isolate flex min-h-svh
        items-center overflow-hidden bg-cream
      "
    >
      {/* Background image */}
      <Image
        src="/images/hero.jpg"
        alt="Brizo Paradiso Hotel swimming pool at night"
        fill
        preload
        sizes="100vw"
        className="object-cover object-center"
      />

      {/* Dark gradient overlay */}
      <div
        aria-hidden="true"
        className="hero-text-overlay absolute inset-0"
      />

      {/* Bottom fade */}
      <div
        aria-hidden="true"
        className="
          hero-bottom-fade pointer-events-none
          absolute inset-x-0 bottom-0 h-[12%]
        "
      />

      {/* Hero content */}
      <div
        className="
          relative z-10 mx-auto w-full max-w-7xl
          px-6 pb-24 pt-36
          md:px-12 lg:pt-28
        "
      >
        <div className="max-w-3xl text-left">

          {/* Heading - EB Garamond */}
          <h1
            id="hero-heading"
            className={`
              ${headingFont.className}
              text-4xl font-normal not-italic
              leading-[1.15] text-white
              sm:text-5xl md:text-6xl
              lg:text-7xl
            `}
          >
            A boutique hotel near Matara,
            Polhena Beach
          </h1>

          {/* Description - DM Sans */}
          <p
            className={`
              ${bodyFont.className}
              mt-6 max-w-xl
              text-lg font-normal not-italic
              leading-relaxed text-white/90
              md:text-xl
            `}
          >
            Easy access to a local family friendly beach
            and yet few minutes away from popular attractions
            such as Doctor House, Shimaguni, Madiha Beach,
            Mirissa and Weligama.
          </p>

          {/* Contact button - DM Sans */}
          <div className="mt-8">
            <CtaLink
              href="#contact"
              className="
                font-sans font-medium not-italic
                bg-cream text-neutral-950
                hover:bg-hover
                hover:text-neutral-950
              "
            >
              Contact Us
            </CtaLink>
          </div>
          {/* Google reviews */}
          <Link
            href="#testimonials"
            className={`
              ${bodyFont.className}
              mt-5 inline-flex flex-wrap items-center gap-3
              text-base font-medium text-white
              transition-colors duration-300
              hover:text-hover
            `}
          >
            <span className="flex items-center gap-1">
              {Array.from({ length: 5 }, (_, index) => (
                <Star
                  key={index}
                  aria-hidden="true"
                  className="size-4 fill-hover text-hover"
                />
              ))}
            </span>

            <span>100+ Google Reviews</span>
          </Link>
        </div>
      </div>
    </section>
  );
}