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
  bg-white px-4 py-3.5 text-sm
  text-neutral-950 placeholder:text-neutral-400
  outline-none transition-colors duration-300
  focus:border-brand focus:ring-1 focus:ring-brand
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
            className="text-sm font-medium text-neutral-800"
          >
            {field.label}

            {field.required && (
              <span className="ml-1 text-brand">*</span>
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
          className="text-sm font-medium text-neutral-800"
        >
          Your Question or Booking Enquiry
          <span className="ml-1 text-brand">*</span>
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
          group h-14 rounded-full
          bg-neutral-950 px-8
          text-sm font-medium text-white
          transition-colors duration-300
          hover:bg-brand hover:text-neutral-950
        "
      >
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

        <ArrowUpRight className="ml-2 size-4" />
      </Button>

      <p className="text-xs text-neutral-500">
        Your enquiry will open in WhatsApp for you to send.
      </p>

    </form>
  );
}