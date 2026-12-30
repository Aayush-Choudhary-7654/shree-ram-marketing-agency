"use client";

import { useState, type FormEvent } from "react";

type Status = "idle" | "sending" | "success" | "error";

const inputClass =
  "w-full border-[3px] border-ink bg-cream px-4 py-3 font-medium text-ink placeholder:text-ink/45";
const labelClass =
  "mb-1.5 block text-sm font-extrabold uppercase tracking-wider text-ink";

/**
 * Consultation enquiry form.
 * Submits JSON to /api/enquiry where it is validated again on the server
 * (never trust client-side validation alone). Includes a honeypot field
 * ("company_website") that humans never see and bots tend to fill.
 */
export default function EnquiryForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [message, setMessage] = useState("");

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("sending");
    setMessage("");

    // Capture the form element now: React nulls event.currentTarget
    // after the handler returns, so reading it after `await` crashes.
    const formElement = event.currentTarget;
    const form = new FormData(formElement);
    const payload = {
      name: String(form.get("name") ?? ""),
      email: String(form.get("email") ?? ""),
      phone: String(form.get("phone") ?? ""),
      service: String(form.get("service") ?? ""),
      message: String(form.get("message") ?? ""),
      company_website: String(form.get("company_website") ?? ""), // honeypot
    };

    try {
      const res = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data: unknown = await res.json().catch(() => null);
      if (!res.ok) {
        const error =
          data && typeof data === "object" && "error" in data
            ? String((data as { error: unknown }).error)
            : "Something went wrong. Please try again.";
        throw new Error(error);
      }
      setStatus("success");
      setMessage(
        "Enquiry received. We'll get back to you shortly — thank you for reaching out.",
      );
      formElement.reset();
    } catch (err) {
      setStatus("error");
      setMessage(
        err instanceof Error
          ? err.message
          : "Something went wrong. Please try again.",
      );
    }
  }

  return (
    <form
      onSubmit={onSubmit}
      className="border-4 border-ink bg-paper p-6 shadow-hard sm:p-8"
      noValidate={false}
    >
      <h3 className="font-display text-3xl uppercase text-ink">
        Get a free consultation
      </h3>
      <p className="mt-2 text-ink/75">
        Tell us about your brand and goals. No spam, no obligation.
      </p>

      <div className="mt-6 grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="enquiry-name" className={labelClass}>
            Your name *
          </label>
          <input
            id="enquiry-name"
            name="name"
            type="text"
            required
            minLength={2}
            maxLength={80}
            autoComplete="name"
            placeholder="e.g. Priya Sharma"
            className={inputClass}
          />
        </div>
        <div>
          <label htmlFor="enquiry-email" className={labelClass}>
            Email *
          </label>
          <input
            id="enquiry-email"
            name="email"
            type="email"
            required
            maxLength={120}
            autoComplete="email"
            placeholder="you@business.com"
            className={inputClass}
          />
        </div>
        <div>
          <label htmlFor="enquiry-phone" className={labelClass}>
            Phone / WhatsApp
          </label>
          <input
            id="enquiry-phone"
            name="phone"
            type="tel"
            maxLength={20}
            autoComplete="tel"
            placeholder="+91 …"
            className={inputClass}
          />
        </div>
        <div>
          <label htmlFor="enquiry-service" className={labelClass}>
            I&apos;m interested in
          </label>
          <select id="enquiry-service" name="service" className={inputClass} defaultValue="Social Media Management">
            <option>Social Media Management</option>
            <option>Digital Marketing</option>
            <option>Branding &amp; Identity</option>
            <option>Content Creation</option>
            <option>Video Editing &amp; Reels</option>
            <option>Advertising Campaigns</option>
            <option>Not sure yet</option>
          </select>
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="enquiry-message" className={labelClass}>
            About your project *
          </label>
          <textarea
            id="enquiry-message"
            name="message"
            required
            minLength={10}
            maxLength={2000}
            rows={4}
            placeholder="What does your business do, and what growth are you aiming for?"
            className={inputClass}
          />
        </div>
      </div>

      {/* Honeypot: hidden from humans, tempting to bots. Do not remove. */}
      <div aria-hidden="true" className="absolute -left-[9999px] top-auto h-px w-px overflow-hidden">
        <label htmlFor="enquiry-company-website">Company website</label>
        <input
          id="enquiry-company-website"
          name="company_website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
        />
      </div>

      <button
        type="submit"
        disabled={status === "sending"}
        className="mt-6 w-full border-[3px] border-ink bg-flame px-7 py-4 font-extrabold uppercase tracking-wider text-ink shadow-hard-sm transition-transform hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
      >
        {status === "sending" ? "Sending…" : "Request My Free Consultation"}
      </button>

      {message && (
        <p
          role={status === "error" ? "alert" : "status"}
          className={`mt-5 border-[3px] border-ink px-4 py-3 font-bold ${
            status === "success" ? "bg-signal text-ink" : "bg-flame text-ink"
          }`}
        >
          {message}
        </p>
      )}
    </form>
  );
}
