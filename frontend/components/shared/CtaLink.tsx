"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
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
        "group h-12 overflow-hidden rounded-full px-7",
        "bg-neutral-950 text-white",
        "hover:bg-brand hover:text-neutral-950",
        "transition-colors duration-300",
        className
      )}
    >
      {/* Animated button text */}
      <span className="relative block h-5 overflow-hidden">
        <span
          className="
            flex flex-col
            transition-transform duration-300 ease-in-out
            group-hover:-translate-y-1/2
            group-focus-visible:-translate-y-1/2
            motion-reduce:transition-none
          "
        >
          <span className="block h-5 leading-5">
            {children}
          </span>

          <span
            aria-hidden="true"
            className="block h-5 leading-5"
          >
            {children}
          </span>
        </span>
      </span>

      {/* Animated icon */}
      {showIcon && (
        <ArrowUpRight
          className="
            size-5 text-brand
            transition-all duration-300
            group-hover:rotate-12
            group-hover:text-neutral-950
          motion-reduce:transition-none
        "
      />
      )}
    </Link>
  );
}
function handleAnchorClick(
  event: React.MouseEvent<HTMLAnchorElement>,
  href: string
) {
  if (
    event.ctrlKey ||
    event.metaKey ||
    event.shiftKey ||
    event.altKey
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