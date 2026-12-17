"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import CtaLink from "@/components/shared/CtaLink";
import { cn } from "@/lib/utils";
import Image from "next/image";

const navigationLinks = [
  { label: "Home", href: "#home" },
  { label: "Accommodation", href: "#rooms" },
  { label: "Experiences", href: "#experiences" },
  { label: "Gallery", href: "#gallery" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header
      className="
        absolute inset-x-0 top-0 z-30
        bg-linear-to-b from-black/60 to-transparent
      "
    >
      <div
        className="
          relative mx-auto flex h-24 max-w-7xl
          items-center justify-between px-6 lg:px-12
        "
      >
     {/* Hotel logo and branding */}
        <Link
        href="#home"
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
        <span className="text-lg font-semibold leading-tight text-white md:text-xl">
        Brizo Paradiso Hotel
        </span>

        <span className="mt-1 text-xs font-normal tracking-wide text-white/90">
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
            "rounded-2xl bg-neutral-950/95 p-6",
            "md:static md:flex md:flex-row md:items-center",
            "md:bg-transparent md:p-0",
            isOpen ? "flex" : "hidden"
          )}
        >
          {navigationLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setIsOpen(false)}
              className="
                text-sm font-medium text-white
                transition-colors duration-300
                hover:text-brand
              "
            >
              {link.label}
            </Link>
          ))}

          <CtaLink href="#rooms">
            Book Now
          </CtaLink>
        </nav>

        {/* Mobile menu button */}
        <Button
          variant="ghost"
          size="icon"
          className="
            text-brand hover:bg-white/10
            hover:text-white md:hidden
          "
          onClick={() => setIsOpen(!isOpen)}
          aria-label={isOpen ? "Close menu" : "Open menu"}
          aria-expanded={isOpen}
          aria-controls="main-navigation"
        >
          {isOpen ? <X /> : <Menu />}
        </Button>
      </div>
    </header>
  );
}