import ExperienceCard from "@/components/shared/ExperienceCard";
import CtaLink from "@/components/shared/CtaLink";
import { headingFont } from "@/lib/fonts";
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

        {/* Section heading */}
        <div className="mx-auto max-w-5xl text-center">
          <p
            className="
              mb-5 text-sm font-semibold
              uppercase tracking-[0.2em]
              text-brand
            "
          >
            Local Experiences
          </p>

          <h2
            id="experiences-heading"
            className={`
              ${headingFont.className}
              text-5xl leading-tight text-neutral-950
              md:text-6xl lg:text-7xl
            `}
          >
            Discover the beauty of Sri Lanka&apos;s{" "}
            <span className="italic">
              southern coast
            </span>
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

        {/* Explore more */}
        <div className="mt-12 flex justify-center">
          <CtaLink href="/experiences">
            Explore Experiences
          </CtaLink>
        </div>

      </div>
    </section>
  );
}
