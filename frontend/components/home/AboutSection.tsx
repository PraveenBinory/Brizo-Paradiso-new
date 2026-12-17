import CtaLink from "@/components/shared/CtaLink";
import { headingFont } from "@/lib/fonts";

const aboutDescriptions = [
  "A charming boutique retreat, just 300 metres from Madiha Beach and 600 metres from the pristine Polhena Beach.",

  "Our intimate seven-room hotel combines personalised hospitality, authentic local cuisine and relaxing spaces for a memorable coastal stay.",
];

export default function AboutSection() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="bg-cream px-6 py-20 md:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-6xl text-center">

        {/* Section heading */}
        <h2
          id="about-heading"
          className={`
            ${headingFont.className}
            mx-auto max-w-4xl text-5xl
            leading-tight text-neutral-950
            md:text-6xl lg:text-7xl
          `}
        >
          Hello from Brizo Paradiso Hotel
        </h2>

        {/* About descriptions */}
        <div
          className="
            mx-auto mt-10 grid max-w-4xl
            grid-cols-1 gap-6
            md:grid-cols-2 md:gap-14
          "
        >
          {aboutDescriptions.map((description) => (
            <p
              key={description}
              className="
                text-lg leading-relaxed
                text-neutral-700 md:text-2xl
              "
            >
              {description}
            </p>
          ))}
        </div>

        {/* View more button */}
        <div className="mt-10">
          <CtaLink href="/about" showIcon={false}>
            View Full About Us
          </CtaLink>
        </div>

      </div>
    </section>
  );
}