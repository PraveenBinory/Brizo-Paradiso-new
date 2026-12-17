import Image from "next/image";
import { Instrument_Serif,Merriweather } from "next/font/google";
import CtaLink from "@/components/shared/CtaLink";

const headingFont = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  display: "swap",
});
const descriptionFont = Merriweather({
  subsets: ["latin"],
  weight: "700",
  display: "swap",
});
export default function HeroSection() {
  return (
    <section
      id="home"
      aria-labelledby="hero-heading"
      className="
        relative isolate min-h-svh
        overflow-hidden bg-white
      "
    >
      {/* Background image */}
      <Image
        src="/images/hero.jpg"
        alt="Tropical pool at a boutique hotel near Polhena Beach"
        fill
        preload
        sizes="100vw"
        className="object-cover object-center"
      />

      {/* Soft overlay to improve text visibility */}
      <div
        aria-hidden="true"
        className="hero-text-overlay absolute inset-0"
      />

      {/* Bottom image fade */}
      <div
        aria-hidden="true"
        className="
          hero-bottom-fade pointer-events-none
          absolute inset-x-0 bottom-0 h-[25%]
        "
      />

      {/* Hero content */}
      <div
        className="
          relative z-10 mx-auto flex max-w-5xl
          flex-col items-center px-6
          pb-36 pt-36 text-center
          sm:pt-40 lg:pt-44
        "
      >
        <h1
          id="hero-heading"
          className={`
            ${headingFont.className}
            max-w-4xl text-4xl leading-[1.1]
            tracking-tight text-neutral-950
            sm:text-5xl md:text-6xl lg:text-7xl
          `}
        >
          A boutique hotel near Matara, Polhena beach
        </h1>

        <p
        className={`
            ${descriptionFont.className}
            mt-6 max-w-2xl text-[17px]
            leading-relaxed text-neutral-950
            md:text-lg
        `}
        >
        Easy access to a local family friendly beach
        and yet few minutes away from popular attractions
        such as Doctor House, Shimaguni, Madiha beach,
        Mirissa and Weligama.
        </p>

        <div className="mt-8">
          <CtaLink href="#contact">
            Contact Us
          </CtaLink>
        </div>
      </div>
    </section>
  );
}