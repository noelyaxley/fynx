"use client";

import { useRef, useState } from "react";
import { Turnstile } from "react-turnstile";
import { Button } from "./button";

type AudienceType = "homeowner" | "developer" | "broker" | "other";

interface EnquiryFormProps {
  defaultAudience?: AudienceType;
  compact?: boolean;
  source?: string;
}

const audiences: { value: AudienceType; label: string }[] = [
  { value: "homeowner", label: "Homeowner / Investor" },
  { value: "developer", label: "Property Developer" },
  { value: "broker", label: "Broker / Partner" },
  { value: "other", label: "Other" },
];

const TURNSTILE_SITE_KEY = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY;

// Fields sit on --fynx-black so they read as recessed inside the --fynx-surface
// card; the border and the focus ring both clear 3:1 against that fill.
const fieldClasses =
  "w-full bg-fynx-black border border-fynx-input-border px-4 py-3 text-sm text-fynx-text placeholder:text-fynx-text-muted focus:border-fynx-gold focus-visible:outline-2 focus-visible:outline-fynx-gold focus-visible:outline-offset-2 transition-colors";

const labelClasses =
  "block text-xs font-display font-semibold uppercase tracking-wider text-fynx-text-muted mb-2";

export function EnquiryForm({
  defaultAudience,
  compact = false,
  source = "website",
}: EnquiryFormProps) {
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [audience, setAudience] = useState<AudienceType>(defaultAudience || "homeowner");
  const [turnstileToken, setTurnstileToken] = useState<string | null>(null);
  const chipRefs = useRef<(HTMLButtonElement | null)[]>([]);

  // Radio-group keyboard model for the audience chips
  function handleChipKeyDown(e: React.KeyboardEvent<HTMLButtonElement>, index: number) {
    const step =
      e.key === "ArrowRight" || e.key === "ArrowDown"
        ? 1
        : e.key === "ArrowLeft" || e.key === "ArrowUp"
          ? -1
          : 0;
    if (!step) return;
    e.preventDefault();
    const next = (index + step + audiences.length) % audiences.length;
    setAudience(audiences[next].value);
    chipRefs.current[next]?.focus();
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    // If Turnstile is enabled but no token yet, block submission
    if (TURNSTILE_SITE_KEY && !turnstileToken) {
      return;
    }

    setStatus("submitting");

    const form = e.currentTarget;
    const data = {
      firstName: (form.elements.namedItem("firstName") as HTMLInputElement).value,
      lastName: (form.elements.namedItem("lastName") as HTMLInputElement).value,
      email: (form.elements.namedItem("email") as HTMLInputElement).value,
      phone: (form.elements.namedItem("phone") as HTMLInputElement)?.value || "",
      audience,
      message: (form.elements.namedItem("message") as HTMLTextAreaElement)?.value || "",
      source,
      page: typeof window !== "undefined" ? window.location.pathname : "",
      utm_source: new URLSearchParams(window.location.search).get("utm_source") || "",
      utm_medium: new URLSearchParams(window.location.search).get("utm_medium") || "",
      utm_campaign: new URLSearchParams(window.location.search).get("utm_campaign") || "",
      turnstileToken: turnstileToken || "",
    };

    try {
      const res = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      if (!res.ok) throw new Error("Submission failed");
      setStatus("success");

      // Track conversion
      if (typeof window !== "undefined" && "gtag" in window) {
        (window as Record<string, unknown> & { gtag: (...args: unknown[]) => void }).gtag("event", "generate_lead", {
          event_category: "form",
          event_label: audience,
          value: 1,
        });
      }
    } catch {
      setStatus("error");
      setTurnstileToken(null);
    }
  }

  if (status === "success") {
    return (
      <div className="border border-fynx-gold/30 bg-fynx-gold/5 p-8 text-center">
        <div className="w-12 h-12 border-2 border-fynx-gold flex items-center justify-center mx-auto mb-4">
          <svg className="w-6 h-6 text-fynx-gold" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <h3 className="font-display text-xl font-bold mb-2">We&apos;ll be in touch</h3>
        <p className="text-fynx-text-secondary text-sm">
          A FYNX specialist will review your enquiry and contact you within one business day.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      {/* Audience selector */}
      {!defaultAudience && (
        <div>
          <span
            id="audience-label"
            className="block text-xs font-display font-semibold uppercase tracking-wider text-fynx-text-muted mb-3"
          >
            I am a
          </span>
          <div className="grid grid-cols-2 gap-2" role="radiogroup" aria-labelledby="audience-label">
            {audiences.map((a, i) => (
              <button
                key={a.value}
                ref={(el) => {
                  chipRefs.current[i] = el;
                }}
                type="button"
                role="radio"
                aria-checked={audience === a.value}
                tabIndex={audience === a.value ? 0 : -1}
                onClick={() => setAudience(a.value)}
                onKeyDown={(e) => handleChipKeyDown(e, i)}
                className={`flex items-center justify-center min-h-[44px] px-3 py-2 text-sm border transition-colors focus-visible:outline-2 focus-visible:outline-fynx-gold focus-visible:outline-offset-2 ${
                  audience === a.value
                    ? "border-fynx-gold bg-fynx-gold/10 text-fynx-gold"
                    : "border-fynx-input-border text-fynx-text-secondary hover:border-fynx-gold/60 hover:text-fynx-text"
                }`}
              >
                {a.label}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Name fields */}
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label htmlFor="firstName" className={labelClasses}>
            First name
          </label>
          <input
            id="firstName"
            name="firstName"
            type="text"
            required
            className={fieldClasses}
          />
        </div>
        <div>
          <label htmlFor="lastName" className={labelClasses}>
            Last name
          </label>
          <input
            id="lastName"
            name="lastName"
            type="text"
            required
            className={fieldClasses}
          />
        </div>
      </div>

      {/* Email */}
      <div>
        <label htmlFor="email" className={labelClasses}>
          Email
        </label>
        <input
          id="email"
          name="email"
          type="email"
          required
          className={fieldClasses}
        />
      </div>

      {/* Phone */}
      {!compact && (
        <div>
          <label htmlFor="phone" className={labelClasses}>
            Phone <span className="text-fynx-text-muted font-normal normal-case tracking-normal">(optional)</span>
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            className={fieldClasses}
          />
        </div>
      )}

      {/* Message */}
      {!compact && (
        <div>
          <label htmlFor="message" className={labelClasses}>
            Tell us about your project <span className="text-fynx-text-muted font-normal normal-case tracking-normal">(optional)</span>
          </label>
          <textarea
            id="message"
            name="message"
            rows={3}
            className={`${fieldClasses} resize-none`}
          />
        </div>
      )}

      {/* Cloudflare Turnstile — only renders if site key is configured */}
      {TURNSTILE_SITE_KEY && (
        <Turnstile
          sitekey={TURNSTILE_SITE_KEY}
          onSuccess={(token) => setTurnstileToken(token)}
          onExpire={() => setTurnstileToken(null)}
          theme="dark"
          className="flex justify-center"
        />
      )}

      <Button
        type="submit"
        variant="primary"
        size="lg"
        className="w-full"
        disabled={status === "submitting" || (!!TURNSTILE_SITE_KEY && !turnstileToken)}
      >
        {status === "submitting" ? "Submitting..." : "Talk to FYNX"}
      </Button>

      {status === "error" && (
        <p className="text-sm text-fynx-error text-center" role="alert">
          We couldn&apos;t confirm your enquiry was delivered. Please try again or{" "}
          <a href="mailto:noel@fynx.com.au" className="underline underline-offset-2 hover:text-fynx-gold">
            email noel@fynx.com.au
          </a>
          .
        </p>
      )}

      <p className="text-xs text-fynx-text-muted text-center">
        Your information is secure. We&apos;ll only use it to respond to your enquiry.
      </p>
    </form>
  );
}
