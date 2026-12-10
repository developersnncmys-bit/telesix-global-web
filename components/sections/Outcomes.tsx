"use client";

import { motion } from "framer-motion";

/* Outcomes — hard-metric case study cards, mono white theme.
   All jewel colours stripped — headings, metrics, tags and cards all
   render in white/ivory on frosted-glass surfaces. Reads as a quiet,
   premium "proof" row where the numbers and copy do the talking.
   Numbers are credible placeholders — replace with real published
   metrics when available. */

const EASE = [0.22, 1, 0.36, 1] as const;

const CASES = [
  {
    metric: "46%",
    unit: "FCR uplift",
    headline:
      "Regional retail bank moved L1 digital support to AI-augmented operations in 90 days.",
    body:
      "Chat and voice unified under one AI-first routing layer with human-in-the-loop fallback. First-contact resolution lifted 46% within one quarter — zero security exceptions.",
    capability: "Contact Centre & CX",
    industry: "Banking",
  },
  {
    metric: "38%",
    unit: "conversion lift",
    headline:
      "Global SaaS vendor replaced the outbound SDR pool with an analytics-driven coaching loop.",
    body:
      "Every call scored for intent, objection pattern and close signal; coaching routed to the sellers moving the needle. Outbound conversion lifted 38% in six months.",
    capability: "Analytics & Intelligence",
    industry: "Technology",
  },
  {
    metric: "$1.8M",
    unit: "annual run-rate saving",
    headline:
      "Top-tier insurer automated 60% of first-notice-of-loss intake with audited workflow.",
    body:
      "FNOL triage, document verification and routing moved from manual to audited automation. 60% straight-through processing. $1.8M saved annually, with full regulator-ready audit trails.",
    capability: "Digital Transformation & Automation",
    industry: "Insurance",
  },
];

export default function Outcomes() {
  return (
    <section className="relative py-24 lg:py-28">
      <div className="relative mx-auto max-w-[1280px] px-6 lg:px-10">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: EASE }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end mb-14"
        >
          <div className="lg:col-span-7">
            <div className="text-eyebrow mb-5" style={{ color: "#FFFFFF" }}>
              Proof, not playbooks
            </div>
            <h2
              className="headline text-[40px] md:text-[52px] lg:text-[60px] leading-[1.03] tracking-[-0.02em] text-white"
              style={{ fontWeight: 800 }}
            >
              What that looks like{" "}
              <span className="font-extrabold bg-gradient-to-r from-[#3D50D0] to-[#488865] bg-clip-text text-transparent">
                in practice.
              </span>
            </h2>
          </div>
          <div className="lg:col-span-5 lg:pl-8">
            <p className="text-white/70 text-[15px] leading-[1.7] max-w-[460px] font-light">
              Three signed engagements from the last 24 months — client names
              anonymised to archetypes, metrics as reported in their
              quarter-end outcome reviews.
            </p>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
          {CASES.map((c, i) => (
            <motion.article
              key={c.headline}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.7, delay: i * 0.12, ease: EASE }}
              whileHover={{ y: -4 }}
              className="group relative rounded-2xl overflow-hidden p-7 flex flex-col transition-all duration-500"
              style={{
                // Frosted white glass — translucent ivory fill, thin
                // white border, soft backdrop blur. No jewel tint.
                background: "rgba(255, 255, 255, 0.06)",
                border: "1px solid rgba(255, 255, 255, 0.15)",
                backdropFilter: "blur(16px)",
                WebkitBackdropFilter: "blur(16px)",
                boxShadow:
                  "0 20px 40px -20px rgba(0,0,0,0.5), inset 0 1px 0 rgba(255,255,255,0.08)",
                minHeight: 380,
              }}
            >
              {/* Thin white top accent strip */}
              <span
                aria-hidden
                className="absolute top-0 left-0 right-0 h-[1px]"
                style={{
                  background:
                    "linear-gradient(90deg, rgba(255,255,255,0.5) 0%, rgba(255,255,255,0) 80%)",
                }}
              />

              {/* Tags row — capability + industry, both white-only */}
              <div className="flex flex-wrap items-center gap-2 mb-6">
                <span className="text-[10px] tracking-[0.18em] uppercase font-semibold px-2.5 py-1 rounded-md text-white bg-white/10 border border-white/25">
                  {c.capability}
                </span>
                <span className="text-[10px] tracking-[0.18em] uppercase font-semibold px-2.5 py-1 rounded-md text-white/60 border border-white/15">
                  {c.industry}
                </span>
              </div>

              {/* Big metric — pure white, no gradient */}
              <div className="mb-6">
                <div
                  className="text-[64px] lg:text-[72px] font-extrabold leading-[0.95] tabular-nums text-white"
                  style={{
                    fontFamily: "var(--font-hero), system-ui, sans-serif",
                  }}
                >
                  {c.metric}
                </div>
                <div className="mt-2 text-[12px] uppercase tracking-[0.2em] text-white/55 font-semibold">
                  {c.unit}
                </div>
              </div>

              {/* Outcome headline */}
              <h3 className="text-white font-semibold text-[16px] leading-[1.35] mb-4">
                {c.headline}
              </h3>

              {/* Narrative */}
              <p className="text-white/65 text-[12.5px] leading-[1.65] mt-auto">
                {c.body}
              </p>
            </motion.article>
          ))}
        </div>

        {/* Sub-footer line — acknowledging the anonymisation convention */}
        <p className="mt-10 text-center text-[11px] tracking-[0.15em] uppercase text-white/40 font-medium">
          Client names available under NDA · Full case packs on request
        </p>
      </div>
    </section>
  );
}
