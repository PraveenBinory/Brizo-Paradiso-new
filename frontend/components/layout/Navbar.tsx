"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Menu, X } from "lucide-react";

import { Button } from "@/components/ui/button";
import CtaLink from "@/components/shared/CtaLink";
import { cn } from "@/lib/utils";

const navigationLinks = [
  { label: "Home", href: "#home" },
  { label: "Accommodation", href: "#rooms" },
  { label: "Experiences", href: "#experiences" },
  { label: "Gallery", href: "#gallery" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    handleScroll();

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 w-full",
        "transition-all duration-500",
        isScrolled
          ? "bg-cream shadow-md"
          : "bg-transparent bg-linear-to-b from-black/70 to-transparent"
      )}
    >
      <div
        className={cn(
          "relative mx-auto flex max-w-7xl",
          "items-center justify-between gap-6 px-6 lg:px-8",
          "transition-all duration-300",
          isScrolled ? "h-20" : "h-24"
        )}
      >
        {/* Hotel logo and branding */}
        <Link
          href="#home"
          onClick={() => setIsOpen(false)}
          className="flex shrink-0 items-center gap-3"
        >
          <Image
            src="/images/logo.png"
            alt="Brizo Paradiso Hotel logo"
            width={56}
            height={56}
            className="h-12 w-12 object-contain md:h-14 md:w-14"
          />

          <div className="flex flex-col">

            {/* Hotel name */}
            <span
              className={cn(
                "text-xl font-semibold leading-tight",
                "md:text-2xl xl:text-[26px]",
                "transition-colors duration-300",
                isScrolled
                  ? "text-neutral-950"
                  : "text-white"
              )}
            >
              Brizo Paradiso Hotel
            </span>

            {/* Hotel location */}
            <span
              className={cn(
                "mt-1 text-[15px] font-medium tracking-wide",
                "transition-colors duration-300",
                isScrolled
                  ? "text-neutral-950"
                  : "text-white"
              )}
            >
              Polhena Beach, Sri Lanka
            </span>
          </div>
        </Link>

        {/* Navigation links */}
        <nav
          id="main-navigation"
          aria-label="Main navigation"
          className={cn(
            "absolute inset-x-4 top-full flex-col gap-6",
            "rounded-2xl bg-cream p-6 shadow-lg",
            "lg:static lg:flex lg:flex-row lg:items-center",
            "lg:gap-5 lg:bg-transparent lg:p-0 lg:shadow-none",
            "xl:gap-7",
            isOpen ? "flex" : "hidden"
          )}
        >
          {navigationLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setIsOpen(false)}
              className={cn(
                "group relative whitespace-nowrap",
                "text-lg font-medium not-italic",
                "transition-colors duration-300",
                isScrolled
                  ? "text-neutral-950 hover:text-hover-dark"
                  : "text-neutral-950 hover:text-hover-dark lg:text-white lg:hover:text-hover"
              )}
            >
              {link.label}

              {/* Animated golden underline */}
              <span
                aria-hidden="true"
                className={cn(
                  "absolute -bottom-1 left-0 h-0.5 w-0",
                  "transition-all duration-300",
                  "group-hover:w-full",
                  "group-focus-visible:w-full",
                  isScrolled
                    ? "bg-hover-dark"
                    : "bg-hover-dark lg:bg-hover"
                )}
              />
            </Link>
          ))}

          {/* Book Now button */}
          <div onClick={() => setIsOpen(false)}>
            <CtaLink
              href="#rooms"
              className="h-11 min-w-0 px-6 text-base"
            >
              Book Now
            </CtaLink>
          </div>
        </nav>

        {/* Mobile menu button */}
        <Button
          variant="ghost"
          size="icon"
          className={cn(
            "size-11 shrink-0 lg:hidden",
            "transition-colors duration-300",
            isScrolled
              ? "text-neutral-950 hover:bg-hover/15 hover:text-hover-dark"
              : "text-white hover:bg-white/10 hover:text-hover"
          )}
          onClick={() => setIsOpen((previous) => !previous)}
          aria-label={isOpen ? "Close menu" : "Open menu"}
          aria-expanded={isOpen}
          aria-controls="main-navigation"
        >
          {isOpen ? (
            <X className="size-6" />
          ) : (
            <Menu className="size-6" />
          )}
        </Button>
      </div>
    </header>
  );
}