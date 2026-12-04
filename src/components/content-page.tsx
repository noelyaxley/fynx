import Link from "next/link";
import { type ReactNode } from "react";
import { JsonLd } from "./json-ld";

/* Server-rendered building blocks for the guide, calculator and
   multi-dwelling pages. No motion wrappers: headings and copy are
   visible in the initial HTML without waiting for hydration. */

export type Faq = { q: string; a: string };

export function PageHero({
  label,
  title,
  accent,
  children,
}: {
  label: string;
  title: string;
  accent?: string;
  children?: ReactNode;
}) {
  return (
    <section className="relative pt-32 pb-16 md:pt-40 md:pb-20 overflow-hidden">
      <div className="absolute inset-0 grid-bg opacity-30" />
      <div className="relative max-w-7xl mx-auto px-6">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-12 h-px bg-fynx-gold" />
          <span className="text-xs font-display font-semibold uppercase tracking-[0.25em] text-fynx-gold">
            {label}
          </span>
        </div>
        <h1 className="font-display text-4xl md:text-6xl font-bold leading-[0.95] max-w-4xl mb-8">
          {title}
          {accent && (
            <>
              {" "}
              <span className="text-gradient-gold">{accent}</span>
            </>
          )}
        </h1>
        {children && (
          <div className="text-lg md:text-xl text-fynx-text-secondary max-w-3xl leading-relaxed space-y-4">
            {children}
          </div>
        )}
      </div>
    </section>
  );
}

export function ContentSection({
  id,
  label,
  title,
  dark,
  children,
  wide,
}: {
  id?: string;
  label?: string;
  title: string;
  dark?: boolean;
  children: ReactNode;
  /** Full-width content (tables) rendered after the prose column. */
  wide?: ReactNode;
}) {
  return (
    <section id={id} className={`relative py-16 md:py-24 ${dark ? "bg-fynx-dark" : ""}`}>
      <div className="max-w-7xl mx-auto px-6">
        {label && (
          <div className="flex items-center gap-3 mb-6">
            <div className="w-8 h-px bg-fynx-gold" />
            <span className="text-xs font-display font-semibold uppercase tracking-[0.2em] text-fynx-gold">
              {label}
            </span>
          </div>
        )}
        <h2 className="font-display text-3xl md:text-4xl font-bold leading-tight max-w-3xl mb-8">
          {title}
        </h2>
        <div className="text-fynx-text-secondary leading-relaxed max-w-3xl space-y-4">
          {children}
        </div>
        {wide && <div className="mt-10">{wide}</div>}
      </div>
    </section>
  );
}

export function GeneralInfoNote({ checked }: { checked?: string }) {
  return (
    <aside
      aria-label="Important information"
      className="border border-fynx-gold/30 bg-fynx-gold/5 p-5 text-sm text-fynx-text-secondary leading-relaxed max-w-3xl"
    >
      <p>
        <strong className="text-fynx-text">General information, not financial advice.</strong>{" "}
        This page does not consider your objectives, financial situation or needs.
        FYNX does not provide financial product advice. Any finance arrangement is
        subject to eligibility, assessment and approval, and terms, conditions,
        fees and charges apply. Talk to a licensed credit provider or adviser before
        you act.
        {checked && <> Lender policies quoted here were checked on {checked} and can change at any time.</>}
      </p>
    </aside>
  );
}

export function FaqList({ faqs }: { faqs: Faq[] }) {
  return (
    <div className="max-w-3xl">
      {faqs.map((faq) => (
        <details key={faq.q} className="group border-b border-fynx-border">
          <summary className="flex cursor-pointer list-none items-start justify-between gap-4 py-6 [&::-webkit-details-marker]:hidden">
            <h3 className="font-display font-semibold text-lg group-hover:text-fynx-gold transition-colors">
              {faq.q}
            </h3>
            <span aria-hidden="true" className="text-fynx-gold text-xl transition-transform group-open:rotate-45">+</span>
          </summary>
          <p className="pb-6 text-fynx-text-secondary leading-relaxed">{faq.a}</p>
        </details>
      ))}
    </div>
  );
}

export function FaqSchema({ faqs }: { faqs: Faq[] }) {
  return (
    <JsonLd
      data={{
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: faqs.map(({ q, a }) => ({
          "@type": "Question",
          name: q,
          acceptedAnswer: { "@type": "Answer", text: a },
        })),
      }}
    />
  );
}

export function TextLink({ href, children }: { href: string; children: ReactNode }) {
  const className = "text-fynx-gold underline underline-offset-4 hover:text-fynx-gold-light";
  if (href.startsWith("http")) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={className}>
        {children}
      </a>
    );
  }
  return (
    <Link href={href} className={className}>
      {children}
    </Link>
  );
}
