"use client";

import type { FormEvent } from "react";
import { ArrowUpRight } from "lucide-react";

import { Button } from "@/components/ui/button";
import { contactDetails } from "@/data/contact";

const fields = [
  {
    name: "name",
    label: "Your Name",
    type: "text",
    placeholder: "Enter your name",
    autoComplete: "name",
    required: true,
  },
  {
    name: "mobile",
    label: "Mobile Number",
    type: "tel",
    placeholder: "Enter your mobile number",
    autoComplete: "tel",
    required: false,
  },
  {
    name: "email",
    label: "Email Address",
    type: "email",
    placeholder: "Enter your email address",
    autoComplete: "email",
    required: true,
  },
];

const inputStyles = `
  w-full rounded-xl border border-neutral-300
  bg-white px-4 py-3.5
  text-base font-normal
  text-neutral-950
  placeholder:text-neutral-500
  outline-none transition-colors duration-300
  focus:border-hover-dark focus:ring-1
  focus:ring-hover-dark
`;

export default function ContactForm() {
  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const formData = new FormData(event.currentTarget);

    const name = formData.get("name");
    const mobile = formData.get("mobile");
    const email = formData.get("email");
    const message = formData.get("message");

    const enquiry = [
      "Hello Brizo Paradiso Hotel,",
      "",
      `Name: ${name}`,
      `Mobile: ${mobile || "Not provided"}`,
      `Email: ${email}`,
      "",
      `Enquiry: ${message}`,
    ].join("\n");

    const whatsappUrl =
      `${contactDetails.whatsappLink}?text=${encodeURIComponent(enquiry)}`;

    window.location.assign(whatsappUrl);
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="mt-8 space-y-5"
    >
      {/* Input fields */}
      {fields.map((field) => (
        <div key={field.name} className="space-y-2">
          <label
            htmlFor={`contact-${field.name}`}
            className="
              block text-lg font-medium
              text-neutral-900
            "
          >
            {field.label}

            {field.required && (
              <span className="ml-1 text-hover-dark">
                *
              </span>
            )}
          </label>

          <input
            id={`contact-${field.name}`}
            name={field.name}
            type={field.type}
            placeholder={field.placeholder}
            autoComplete={field.autoComplete}
            required={field.required}
            className={inputStyles}
          />
        </div>
      ))}

      {/* Enquiry message */}
      <div className="space-y-2">
        <label
          htmlFor="contact-message"
          className="
            block text-lg font-medium
            text-neutral-900
          "
        >
          Your Question or Booking Enquiry

          <span className="ml-1 text-hover-dark">
            *
          </span>
        </label>

        <textarea
          id="contact-message"
          name="message"
          placeholder="How can we help you?"
          rows={5}
          required
          className={`${inputStyles} resize-y`}
        />
      </div>

      {/* Submit button */}
      <Button
        type="submit"
        className="
          group h-14 rounded-full px-8
          bg-neutral-950
          text-lg font-medium text-white
          hover:bg-hover hover:text-neutral-950
          focus-visible:bg-hover
          focus-visible:text-neutral-950
          transition-colors duration-300
        "
      >
        {/* Animated button text */}
        <span className="relative overflow-hidden">
          <span
            className="
              block transition-transform duration-300
              group-hover:-translate-y-full
              motion-reduce:transform-none
            "
          >
            Send Enquiry
          </span>

          <span
            aria-hidden="true"
            className="
              absolute inset-0 translate-y-full
              transition-transform duration-300
              group-hover:translate-y-0
              motion-reduce:hidden
            "
          >
            Send Enquiry
          </span>
        </span>

        {/* Animated arrow */}
        <ArrowUpRight
          aria-hidden="true"
          className="
            ml-2 size-5 text-hover
            transition-all duration-300
            group-hover:rotate-12
            group-hover:text-neutral-950
            group-focus-visible:text-neutral-950
            motion-reduce:transform-none
            motion-reduce:transition-none
          "
        />
      </Button>

      {/* WhatsApp instruction */}
      <p
        className="
          text-lg font-medium
          leading-relaxed text-neutral-700
        "
      >
        Your enquiry will open in WhatsApp for you to send.
      </p>
    </form>
  );
}