"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";

const inputClass =
  "min-h-11 w-full rounded-lg border border-proud-dark-blue/20 bg-white px-4 py-2.5 text-base text-proud-dark-blue outline-none transition-colors placeholder:text-proud-dark-blue/40 focus:border-proud-sage focus:ring-2 focus:ring-proud-sage/20 sm:text-sm";

const labelClass = "mb-1.5 text-sm font-semibold text-proud-dark-blue";

export function ContactSection() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitted(true);
  }

  return (
    <section id="contact" className="bg-proud-light-blue">
      <div className="mx-auto max-w-7xl px-4 py-12 text-center sm:px-6 sm:py-16 lg:px-8 lg:py-20">
        <h2 className="mb-4 text-balance text-xl font-extrabold uppercase tracking-tight text-proud-dark-blue sm:text-2xl md:text-3xl">
          Contact Us
        </h2>
        <p className="mx-auto max-w-xl text-proud-dark-blue/80">
          Ready to transform your workplace culture? Get in touch with the Proud
          Co Lab team.
        </p>

        {submitted ? (
          <div className="mx-auto mt-8 max-w-lg rounded-xl border border-proud-sage/30 bg-white p-8 text-center shadow-sm">
            <p className="text-lg font-bold text-proud-dark-blue">
              Message sent.
            </p>
            <p className="mt-2 text-sm text-proud-dark-blue/80">
              Thanks for reaching out. We&apos;ll get back to you soon.
            </p>
          </div>
        ) : (
          <form
            onSubmit={handleSubmit}
            className="mx-auto mt-8 max-w-lg rounded-xl border border-proud-dark-blue/10 bg-white p-4 text-left shadow-sm sm:p-6 md:p-8"
          >
            <div className="space-y-5">
              <div className="space-y-2">
                <Label htmlFor="contact-name" className={labelClass}>
                  Name
                </Label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  required
                  autoComplete="name"
                  className={inputClass}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="contact-email" className={labelClass}>
                  Email
                </Label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  required
                  autoComplete="email"
                  className={inputClass}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="contact-message" className={labelClass}>
                  Message
                </Label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={4}
                  required
                  className={cn(inputClass, "resize-y")}
                />
              </div>
            </div>

            <Button
              type="submit"
              variant="proud"
              size="cta"
              className="mt-6 h-auto min-h-11 w-full whitespace-normal py-3 sm:w-auto"
            >
              Send message
            </Button>
          </form>
        )}
      </div>
    </section>
  );
}
