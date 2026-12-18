"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import { buttonVariants } from "@/components/ui/button";
import { bodyFont } from "@/lib/fonts";
import { cn } from "@/lib/utils";

interface CtaLinkProps {
  href: string;
  children: string;
  className?: string;
  showIcon?: boolean;
}

export default function CtaLink({
  href,
  children,
  className,
  showIcon = true,
}: CtaLinkProps) {
  return (
    <Link
      href={href}
      onClick={(event) => handleAnchorClick(event, href)}
      className={cn(
        buttonVariants({ size: "lg" }),

        bodyFont.className,

        "group h-12 min-w-[150px] overflow-hidden rounded-full px-8",

        "bg-neutral-950 text-white",

        "text-lg font-medium not-italic",

        "hover:bg-hover hover:text-neutral-950",

        "focus-visible:bg-hover focus-visible:text-neutral-950",

        "transition-colors duration-300",

        className
      )}
    >
      {/* Animated button text */}
      <span className="relative block h-7 overflow-hidden">
        <span
          className="
            flex flex-col
            text-inherit font-medium
            transition-transform duration-300 ease-in-out
            group-hover:-translate-y-1/2
            group-focus-visible:-translate-y-1/2
            motion-reduce:transform-none
            motion-reduce:transition-none
          "
        >
          <span className="block h-7 leading-7 text-inherit">
            {children}
          </span>

          <span
            aria-hidden="true"
            className="block h-7 leading-7 text-inherit"
          >
            {children}
          </span>
        </span>
      </span>

      {/* Animated icon */}
      {showIcon && (
        <ArrowUpRight
          aria-hidden="true"
          className="
            size-5 text-hover
            transition-all duration-300
            group-hover:rotate-12
            group-hover:text-neutral-950
            group-focus-visible:text-neutral-950
            motion-reduce:transform-none
            motion-reduce:transition-none
          "
        />
      )}
    </Link>
  );
}

/* Smooth navigation between homepage sections */

function handleAnchorClick(
  event: React.MouseEvent<HTMLAnchorElement>,
  href: string
) {
  if (
    event.defaultPrevented ||
    event.ctrlKey ||
    event.metaKey ||
    event.shiftKey ||
    event.altKey ||
    event.button !== 0
  ) {
    return;
  }

  if (href.startsWith("#") || href.startsWith("/#")) {
    const sectionId = href.split("#")[1];

    const section = document.getElementById(sectionId);

    if (section) {
      event.preventDefault();

      section.scrollIntoView({
        behavior: window.matchMedia(
          "(prefers-reduced-motion: reduce)"
        ).matches
          ? "instant"
          : "smooth",
        block: "start",
      });

      window.history.pushState(null, "", `#${sectionId}`);
    }
  }
}