import Image from "next/image";
import CtaLink from "@/components/shared/CtaLink";
import { headingFont } from "@/lib/fonts";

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

          <h1
            id="hero-heading"
            className={`
              ${headingFont.className}
              text-4xl font-medium not-italic
              leading-[1.15] text-white
              sm:text-5xl md:text-6xl
              lg:text-7xl
            `}
          >
            A boutique hotel near Matara,
            Polhena Beach
          </h1>

          <p
            className="
              mt-6 max-w-xl
              text-lg font-normal
              leading-relaxed text-white/90
              md:text-xl
            "
          >
            Easy access to a local family friendly beach
            and yet few minutes away from popular attractions
            such as Doctor House, Shimaguni, Madiha Beach,
            Mirissa and Weligama.
          </p>

          <div className="mt-8">
            <CtaLink
              href="#contact"
              className="
                bg-cream text-neutral-950
                hover:bg-hover
                hover:text-neutral-950
              "
            >
              Contact Us
            </CtaLink>
          </div>

        </div>
      </div>
    </section>
  );
}