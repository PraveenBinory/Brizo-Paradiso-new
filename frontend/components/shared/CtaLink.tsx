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