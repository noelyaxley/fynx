"use client";

import { faqs } from "./questions";
import Link from "next/link";
import { motion } from "framer-motion";
import { Section, SectionTitle, FadeIn } from "@/components/section";
import { Button } from "@/components/button";

export function FAQContent() {
  return (
    <>
      <section className="relative pt-32 pb-16 md:pt-40 md:pb-24 overflow-hidden">
        <div className="absolute inset-0 grid-bg opacity-40" />
        <div className="relative max-w-7xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex items-center gap-3 mb-6"
          >
            <div className="w-12 h-px bg-fynx-gold" />
            <span className="text-xs font-display font-semibold uppercase tracking-[0.25em] text-fynx-gold">
              FAQ
            </span>
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="font-display text-4xl md:text-6xl font-bold leading-[0.95] max-w-4xl mb-8"
          >
            Frequently asked questions
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="text-lg text-fynx-text-secondary max-w-2xl leading-relaxed"
          >
            Clear answers about prefab finance, modular construction loans, and
            how FYNX works.
          </motion.p>
        </div>
      </section>

      {faqs.map((category, i) => (
        <Section
          key={category.category}
          className={i % 2 === 0 ? "bg-fynx-dark" : ""}
        >
          <h2 className="flex items-center gap-3 mb-6">
            <span className="w-8 h-px bg-fynx-gold" />
            <span className="text-xs font-display font-semibold uppercase tracking-[0.2em] text-fynx-gold">
              {category.category}
            </span>
          </h2>
          <div className="max-w-3xl">
            {category.questions.map((faq) => (
              <details key={faq.q} className="group border-b border-fynx-border">
                <summary className="flex cursor-pointer list-none items-start justify-between gap-4 py-6 [&::-webkit-details-marker]:hidden">
                  <span className="font-display font-semibold text-lg group-hover:text-fynx-gold transition-colors">
                    {faq.q}
                  </span>
                  <span aria-hidden="true" className="text-fynx-gold text-xl transition-transform group-open:rotate-45">+</span>
                </summary>
                <p className="pb-6 text-fynx-text-secondary leading-relaxed max-w-3xl">
                  {faq.a}
                  {faq.link && (
                    <>
                      {" "}
                      <Link href={faq.link.href} className="text-fynx-gold hover:text-fynx-gold-light">
                        {faq.link.label}
                      </Link>
                    </>
                  )}
                </p>
              </details>
            ))}
          </div>
        </Section>
      ))}

      <Section className="bg-fynx-dark" grid>
        <div className="max-w-3xl mx-auto text-center">
          <SectionTitle className="mb-6">Still have questions?</SectionTitle>
          <FadeIn delay={0.2}>
            <p className="text-fynx-text-secondary text-lg leading-relaxed mb-10">
              We&apos;d rather have a real conversation than answer generic
              questions. Get in touch and a FYNX specialist will respond
              directly.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button href="/contact" size="lg">
                Talk to FYNX
              </Button>
              <Button href="/prefab-home-finance" variant="outline" size="lg">
                Prefab home finance
              </Button>
              <Button href="/developer-finance" variant="outline" size="lg">
                Developer finance
              </Button>
            </div>
          </FadeIn>
        </div>
      </Section>
    </>
  );
}
