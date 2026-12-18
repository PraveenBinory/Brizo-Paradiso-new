import Image from "next/image";
import { headingFont, bodyFont } from "@/lib/fonts";
import { cn } from "@/lib/utils";

const statistics = [
  {
    value: "7",
    label: "Boutique Rooms",
  },
  {
    value: "300m",
    label: "From Madiha Beach",
  },
  {
    value: "600m",
    label: "From Polhena Beach",
  },
  {
    value: "1",
    label: "Swimming Pool",
  },
];

export default function StatsSection() {
  return (
    <section
      id="stats"
      aria-labelledby="stats-heading"
      className="bg-cream px-2 pb-4 sm:px-4"
    >
      <div
        className="
          relative isolate flex min-h-[650px]
          flex-col overflow-hidden rounded-3xl
          bg-neutral-900 lg:min-h-[680px]
        "
      >
        {/* Background photograph */}
        <Image
          src="/images/stats.jpg"
          alt="Relaxing atmosphere at Brizo Paradiso Hotel"
          fill
          sizes="100vw"
          className="object-cover object-center"
        />

        {/* Dark background overlay */}
        <div
          aria-hidden="true"
          className="
            absolute inset-0
            bg-linear-to-r
            from-black/70 via-black/45 to-black/30
          "
        />

        {/* Main content */}
        <div
          className="
            relative z-10 mx-auto flex w-full
            max-w-7xl flex-1 flex-col
            justify-between px-6 pb-8 pt-16
            md:px-12 md:pt-24
          "
        >

          {/* Heading and description */}
          <div className="max-w-2xl">

            {/* Heading - EB Garamond */}
            <h2
              id="stats-heading"
              className={`
                ${headingFont.className}
                text-4xl font-normal not-italic
                leading-[1.15] text-white
                md:text-5xl lg:text-6xl
              `}
            >
              Small in size, rich in hospitality.
            </h2>

            {/* Description - DM Sans */}
            <p
              className={`
                ${bodyFont.className}
                mt-6 max-w-xl text-base
                font-normal not-italic
                leading-relaxed text-white/90
                md:text-2xl
              `}
            >
              Experience personalised comfort and authentic
              Sri Lankan hospitality, just moments from
              the beautiful southern coast.
            </p>
          </div>

          {/* Glass-effect statistics panel */}
          <div
            className="
              mt-20 grid grid-cols-2
              rounded-2xl border border-white/20
              bg-white/15 py-8
              backdrop-blur-lg
              lg:grid-cols-4
            "
          >
            {statistics.map((stat, index) => (
              <div
                key={stat.label}
                className={cn(
                  "px-6 py-4 md:px-8",
                  index > 0 &&
                    "lg:border-l lg:border-white/25"
                )}
              >

                {/* Statistic value - DM Sans */}
                <p
                  className={`
                    ${bodyFont.className}
                    text-4xl font-medium not-italic
                    tabular-nums text-white
                    md:text-6xl lg:text-7xl
                  `}
                >
                  {stat.value}
                </p>

                {/* Statistic label - DM Sans */}
                <p
                  className={`
                    ${bodyFont.className}
                    mt-3 text-xs font-medium not-italic
                    uppercase tracking-widest
                    text-white/80
                  `}
                >
                  {stat.label}
                </p>

              </div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}