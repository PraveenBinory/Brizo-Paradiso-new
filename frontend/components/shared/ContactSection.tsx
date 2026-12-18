import ContactForm from "@/components/contact/ContactForm";
import ContactDetails from "@/components/contact/ContactDetails";
import ContactMap from "@/components/contact/ContactMap";

import { headingFont, bodyFont } from "@/lib/fonts";

interface ContactSectionProps {
  headingAs?: "h1" | "h2";
}

export default function ContactSection({
  headingAs = "h2",
}: ContactSectionProps) {
  const Heading = headingAs;

  return (
    <section
      id="contact"
      aria-label="Contact us"
      className="
        bg-cream px-6 py-16
        md:px-12 md:py-24
        lg:py-28
      "
    >
      <div
        className="
          mx-auto grid max-w-7xl
          grid-cols-1 items-stretch
          gap-12
          lg:grid-cols-2 lg:gap-16
        "
      >
        {/* Left side */}
        <div>

          {/* Section heading - EB Garamond */}
          <Heading
            className={`
              ${headingFont.className}
              text-4xl font-normal not-italic
              leading-[1.15] text-neutral-950
              md:text-5xl lg:text-6xl
            `}
          >
            Let&apos;s Plan Your Stay
          </Heading>

          {/* Introduction - DM Sans */}
          <p
            className={`
              ${bodyFont.className}
              mt-5 text-xl font-normal not-italic
              leading-relaxed text-neutral-700
            `}
          >
            Have a question or planning a visit?
            Get in touch with our team and let us help
            you create a memorable stay.
          </p>

          {/* Enquiry form */}
          <ContactForm />

          {/* Hotel contact information */}
          <ContactDetails />

        </div>

        {/* Right side */}
        <ContactMap />

      </div>
    </section>
  );
}