import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import { headingFont } from "@/lib/fonts";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import type { Experience } from "@/data/experiences";

interface ExperienceCardProps {
  experience: Experience;
}

export default function ExperienceCard({
  experience,
}: ExperienceCardProps) {
  return (
    <Link
      href={experience.href}
      className="
        group flex h-full flex-col
        rounded-3xl bg-white p-3
        transition-shadow duration-300
        hover:shadow-lg
      "
    >
      {/* Experience image */}
      <div
        className="
          relative aspect-[4/3]
          overflow-hidden rounded-2xl
        "
      >
        <Image
          src={experience.image}
          alt={experience.title}
          fill
          sizes="
            (min-width: 1024px) 33vw,
            (min-width: 768px) 50vw,
            100vw
          "
          className="
            object-cover
            transition-transform duration-700
            group-hover:scale-105
            motion-reduce:transition-none
          "
        />
      </div>

      {/* Card title and arrow */}
      <div
        className="
          flex flex-1 items-center
          justify-between gap-4
          px-2 py-5
        "
      >

        {/* Card heading - EB Garamond */}
        <h3
          className={`
            ${headingFont.className}
            text-2xl font-normal not-italic
            text-neutral-950
            md:text-3xl
          `}
        >
          {experience.title}
        </h3>

        {/* Reuse shadcn button styling */}
        <span
          aria-hidden="true"
          className={cn(
            buttonVariants({
              variant: "ghost",
              size: "icon",
            }),
            "size-12 shrink-0 rounded-full",
            "bg-brand/15 text-brand",
            "transition-colors duration-300",
            "group-hover:bg-brand",
            "group-hover:text-neutral-950"
          )}
        >
          <ArrowUpRight
            className="
              size-5 transition-transform duration-300
              group-hover:rotate-12
              motion-reduce:transition-none
            "
          />
        </span>

      </div>
    </Link>
  );
}