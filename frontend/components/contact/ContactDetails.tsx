import { MapPin, Phone, Clock } from "lucide-react";

import { headingFont } from "@/lib/fonts";
import { contactDetails } from "@/data/contact";

export default function ContactDetails() {
  return (
    <div className="mt-10 border-t border-neutral-300 pt-8">

      <h3
        className={`
          ${headingFont.className}
          text-4xl text-neutral-950
        `}
      >
        Contact Information
      </h3>

      <div className="mt-6 space-y-6">

        {/* Address */}
        <div className="flex items-start gap-4">

          <MapPin
            className="mt-1 size-6 shrink-0 text-brand"
            strokeWidth={1.5}
          />

          <div>
            <p className="font-medium text-neutral-950">
              Visit Us
            </p>

            <p className="mt-1 text-sm leading-relaxed text-neutral-600">
              {contactDetails.hotelName}
              <br />
              {contactDetails.address}
            </p>
          </div>

        </div>

        {/* Telephone */}
        <div className="flex items-start gap-4">

          <Phone
            className="mt-1 size-6 shrink-0 text-brand"
            strokeWidth={1.5}
          />

          <div>
            <p className="font-medium text-neutral-950">
              Call Us
            </p>

            <a
              href={contactDetails.phoneLink}
              className="
                mt-1 inline-block text-sm text-neutral-600
                transition-colors hover:text-brand
              "
            >
              {contactDetails.phone}
            </a>
          </div>

        </div>

        {/* Check-in and check-out */}
        <div className="flex items-start gap-4">

          <Clock
            className="mt-1 size-6 shrink-0 text-brand"
            strokeWidth={1.5}
          />

          <div>
            <p className="font-medium text-neutral-950">
              Check-in & Check-out
            </p>

            <p className="mt-1 text-sm leading-relaxed text-neutral-600">
              Check-in: {contactDetails.checkIn}
              <br />
              Check-out: {contactDetails.checkOut}
            </p>
          </div>

        </div>

      </div>
    </div>
  );
}