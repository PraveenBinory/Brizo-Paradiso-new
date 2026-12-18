import ExperienceCard from "@/components/shared/ExperienceCard";
import CtaLink from "@/components/shared/CtaLink";

import { headingFont, bodyFont } from "@/lib/fonts";
import { experiences } from "@/data/experiences";

export default function ExperiencesSection() {
  return (
    <section
      id="experiences"
      aria-labelledby="experiences-heading"
      className="
        experiences-background
        rounded-t-[32px]
        px-6 py-20 md:py-28 lg:py-32
      "
    >
      <div className="mx-auto max-w-7xl">

        {/* Section heading - EB Garamond */}
        <div className="mx-auto max-w-5xl text-center">
          <h2
            id="experiences-heading"
            className={`
              ${headingFont.className}
              text-4xl font-normal not-italic
              leading-[1.15] text-neutral-950
              md:text-5xl lg:text-6xl
            `}
          >
            Discover the beauty of Sri Lanka&apos;s southern coast
          </h2>
        </div>

        {/* Experience cards */}
        <div
          className="
            mt-14 grid grid-cols-1 gap-6
            md:grid-cols-2 lg:grid-cols-3
          "
        >
          {experiences.map((experience) => (
            <ExperienceCard
              key={experience.id}
              experience={experience}
            />
          ))}
        </div>

        {/* Explore more button - DM Sans */}
        <div className="mt-12 flex justify-center">
          <CtaLink
            href="/experiences"
            className={`
              ${bodyFont.className}
              font-medium not-italic
            `}
          >
            Explore Experiences
          </CtaLink>
        </div>

      </div>
    </section>
  );
}