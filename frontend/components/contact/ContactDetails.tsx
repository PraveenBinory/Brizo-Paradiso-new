import { MapPin, Phone, Clock } from "lucide-react";

import { headingFont } from "@/lib/fonts";
import { contactDetails } from "@/data/contact";

export default function ContactDetails() {
  return (
    <div className="mt-10 border-t border-neutral-300 pt-8">

      {/* Section heading */}
      <h3
        className={`
          ${headingFont.className}
          text-4xl font-medium not-italic
          text-neutral-950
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
            <p className="text-xl  text-neutral-950">
              Visit Us
            </p>

            <p className="mt-2 text-lg  text-neutral-900">
              {contactDetails.hotelName}
            </p>

            <p className="
              mt-1 text-lg font-medium
              leading-relaxed text-neutral-700
            ">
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
            <p className="text-xl  text-neutral-950">
              Call Us
            </p>

            <a
              href={contactDetails.phoneLink}
              className="
                mt-2 inline-block text-lg 
                text-neutral-800
                transition-colors duration-300
                hover:text-hover-dark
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
            <p className="text-xl  text-neutral-950">
              Check-in & Check-out
            </p>

            <p className="
              mt-2 text-lg font-medium
              leading-relaxed text-neutral-700
            ">
              Check-in:{" "}
              <span className="text-neutral-950">
                {contactDetails.checkIn}
              </span>
            </p>

            <p className="
              mt-1 text-lg font-medium
              leading-relaxed text-neutral-700
            ">
              Check-out:{" "}
              <span className=" text-neutral-950">
                {contactDetails.checkOut}
              </span>
            </p>
          </div>

        </div>

      </div>
    </div>
  );
}