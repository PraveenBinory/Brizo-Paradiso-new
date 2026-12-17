import Link from "next/link";

import {
  MessageCircle,
  MapPin,
  Phone,
} from "lucide-react";
import {
  FaFacebookF as Facebook,
  FaInstagram as Instagram,
} from "react-icons/fa";

import FooterGallery from "@/components/shared/FooterGallery";
import { headingFont } from "@/lib/fonts";
import { contactDetails } from "@/data/contact";
import { footerLinkGroups, socialLinks } from "@/data/footer";

export default function Footer() {
  const socials = [
    {
      name: "Facebook",
      href: socialLinks.facebook,
      icon: Facebook,
    },
    {
      name: "Instagram",
      href: socialLinks.instagram,
      icon: Instagram,
    },
    {
      name: "WhatsApp",
      href: contactDetails.whatsappLink,
      icon: MessageCircle,
    },
  ].filter((social) => Boolean(social.href));

  return (
    <footer className="bg-cream">

      {/* Upper photo gallery */}
      <FooterGallery />

      {/* Main footer with overlapping background */}
      <div
        className="
          relative rounded-t-3xl
          bg-gallery text-white
          -mt-[75px]
          md:-mt-[110px]
          lg:-mt-[120px]
        "
      >
        <div
          className="
            mx-auto max-w-7xl px-6 pb-7
            pt-[125px]
            md:pt-[170px]
            lg:pt-[180px]
          "
        >
          <div
            className="
              grid grid-cols-1 gap-10
              sm:grid-cols-2 lg:grid-cols-4
            "
          >

            {/* Hotel information */}
            <div>
              <Link
                href="/"
                className={`
                  ${headingFont.className}
                  text-4xl text-cream
                `}
              >
                Brizo Paradiso
              </Link>

              <p className="mt-2 text-sm text-neutral-400">
                Polhena Beach, Sri Lanka
              </p>

              <p
                className="
                  mt-5 max-w-xs
                  text-sm leading-relaxed
                  text-neutral-300
                "
              >
                A boutique coastal retreat offering
                authentic Sri Lankan hospitality,
                relaxing stays and unforgettable experiences.
              </p>

              {/* Social media icons */}
              <div className="mt-6 flex flex-wrap gap-3">
                {socials.map(({ name, href, icon: Icon }) => (
                  <a
                    key={name}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={name}
                    className="
                      flex size-11 items-center
                      justify-center rounded-full
                      border border-brand text-brand
                      transition-all duration-300
                      hover:-translate-y-1
                      hover:bg-brand hover:text-gallery
                    "
                  >
                    <Icon
                      className="size-5"
                      strokeWidth={1.5}
                    />
                  </a>
                ))}
              </div>
            </div>

            {/* Navigation columns */}
            {footerLinkGroups.map((group) => (
              <div key={group.title}>
                <h3
                  className="
                    mb-5 text-xs font-semibold
                    uppercase tracking-[0.18em]
                    text-brand
                  "
                >
                  {group.title}
                </h3>

                <ul className="space-y-3">
                  {group.links.map((link) => (
                    <li key={link.label}>
                      <Link
                        href={link.href}
                        className={`
                          ${headingFont.className}
                          text-2xl text-neutral-200
                          transition-colors duration-300
                          hover:text-brand
                        `}
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}

            {/* Contact information */}
            <div>
              <h3
                className="
                  mb-5 text-xs font-semibold
                  uppercase tracking-[0.18em]
                  text-brand
                "
              >
                Contact
              </h3>

              <div className="space-y-5">

                {/* Phone number */}
                <a
                  href={contactDetails.phoneLink}
                  className="
                    flex items-center gap-3
                    text-neutral-200
                    transition-colors hover:text-brand
                  "
                >
                  <Phone
                    className="size-5 shrink-0 text-brand"
                    strokeWidth={1.5}
                  />

                  {contactDetails.phone}
                </a>

                {/* Hotel address */}
                <a
                  href={contactDetails.directionsLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="
                    flex items-start gap-3
                    text-sm leading-relaxed
                    text-neutral-300
                    transition-colors hover:text-brand
                  "
                >
                  <MapPin
                    className="size-5 shrink-0 text-brand"
                    strokeWidth={1.5}
                  />

                  {contactDetails.address}
                </a>
              </div>
            </div>

          </div>

          {/* Copyright */}
          <div
            className="
              mt-14 flex flex-col gap-4
              border-t border-white/15 pt-6
              text-sm tracking-wide text-neutral-400
              md:flex-row md:items-center
              md:justify-between
            "
          >
            <p>
            © 2026 Brizo Paradiso Hotel. All rights reserved.
            </p>
            <Link
              href="/"
              className="transition-colors hover:text-brand text-sm"
            >
              Back to Home
            </Link>
          </div>

        </div>
      </div>
    </footer>
  );
}