import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import {
  FaInstagram as Instagram,
} from "react-icons/fa";

import { headingFont } from "@/lib/fonts";
import { footerImages, socialLinks } from "@/data/footer";
import { buttonVariants } from "@/components/ui/button";

export default function FooterGallery() {
  return (
    <section
      aria-labelledby="footer-gallery-heading"
      className="bg-cream pt-16 md:pt-20"
    >
      {/* Gallery heading */}
      <div className="mx-auto max-w-7xl px-6">
        <div
          className="
            flex flex-col gap-6
            md:flex-row md:items-end
            md:justify-between
          "
        >
          <div>
            <p
              className="
                mb-4 flex items-center gap-2
                text-xs font-semibold uppercase
                tracking-[0.2em] text-brand
              "
            >
              <Instagram className="size-4" />
              Brizo Paradiso
            </p>

            <h2
              id="footer-gallery-heading"
              className={`
                ${headingFont.className}
                text-5xl leading-tight text-neutral-950
                md:text-6xl lg:text-7xl
              `}
            >
              Life at{" "}
              <span className="italic">
                Brizo Paradiso
              </span>
            </h2>
          </div>

          {/* Follow us button */}
          <div>
            <Link
              href={socialLinks.instagram || "/#gallery"}
              target={
                socialLinks.instagram ? "_blank" : undefined
              }
              rel={
                socialLinks.instagram
                  ? "noopener noreferrer"
                  : undefined
              }
              className={buttonVariants({
                variant: "outline",
                className: `
                  group h-12 rounded-full
                  border-neutral-900 bg-transparent
                  px-7 text-xs font-semibold uppercase
                  tracking-[0.12em]
                  transition-colors duration-300
                  hover:border-brand hover:bg-brand
                `,
              })}
            >
              {socialLinks.instagram
                ? "Follow Us"
                : "View Gallery"}

              <ArrowUpRight
                className="
                  ml-2 size-4
                  transition-transform duration-300
                  group-hover:-translate-y-1
                  group-hover:translate-x-1
                "
              />
            </Link>
          </div>
        </div>
      </div>

      {/* Overlapping footer photographs */}
      <div
        className="
          relative z-10 mx-auto mt-10
          grid max-w-7xl grid-cols-2
          gap-3 px-6
          md:mt-12 md:grid-cols-4 md:gap-4
        "
      >
        {footerImages.map((image) => (
          <div
            key={image.id}
            className="
              group relative overflow-hidden
              rounded-2xl
              h-[150px] md:h-[220px] lg:h-[240px]
            "
          >
            <Image
              src={image.src}
              alt={image.alt}
              fill
              sizes="(max-width: 768px) 50vw, 25vw"
              className="
                object-cover
                transition-transform duration-700
                group-hover:scale-110
                motion-reduce:transform-none
              "
            />
          </div>
        ))}
      </div>
    </section>
  );
}