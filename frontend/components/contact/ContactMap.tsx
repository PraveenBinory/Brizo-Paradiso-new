import { Navigation } from "lucide-react";

import { contactDetails } from "@/data/contact";
import { buttonVariants } from "@/components/ui/button";

export default function ContactMap() {
  return (
    <div
      className="
        relative min-h-[400px]
        overflow-hidden rounded-3xl
        md:min-h-[500px]
        lg:min-h-full
      "
    >

      {/* Google Maps */}
      <iframe
        src={contactDetails.mapEmbedUrl}
        title="Brizo Paradiso Hotel Location"
        width="100%"
        height="100%"
        loading="lazy"
        allowFullScreen
        referrerPolicy="no-referrer-when-downgrade"
        className="absolute inset-0 h-full w-full border-0"
      />

      {/* Directions button */}
      <a
        href={contactDetails.directionsLink}
        target="_blank"
        rel="noopener noreferrer"
        className={buttonVariants({
          className: `
            absolute bottom-8 right-5
            h-12 rounded-full bg-neutral-950
            px-6 text-white shadow-lg
            transition-colors duration-300
            hover:bg-brand hover:text-neutral-950
          `,
        })}
      >
        <Navigation className="size-4" />

        Get Directions
      </a>

    </div>
  );
}