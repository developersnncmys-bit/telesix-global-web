"use client";

import { motion } from "framer-motion";

/* WhyBrands — mono white/glass theme.
   All jewel colours stripped. Cards are frosted white glass, headings
   and proof lines render in white/ivory, left accent bar is a subtle
   white line. Six reasons still carry their numbered identity (01–06)
   but visually read as one unified set rather than a jewel palette
   swatch. */
const points = [
  {
    num: "01",
    title: "Single accountable owner",
    body:
      "One named delivery manager owns your SLA from transition to the weekly scorecard — no vendor-management overhead, no finger-pointing across teams.",
    proof: "One owner. One invoice.",
  },
  {
    num: "02",
    title: "Enterprise AI, in production",
    body:
      "Our AI resolves customer conversations and processes transactions today, in regulated industries — with full audit trails and human-in-the-loop by default.",
    proof: "Human expertise. AI scale.",
  },
  {
    num: "03",
    title: "Outcome-based commercials",
    body:
      "Pricing tied to resolved conversations, qualified leads and processed records — so you pay for what moved the business, not for chairs filled.",
    proof: "You buy outcomes, not hours.",
  },
  {
    num: "04",
    title: "Live inside a quarter",
    body:
      "A measured week-by-week transition plan with named milestones and clean handovers at each stage. No big-bang cutovers, no unmonitored risk.",
    proof: "90 days to steady-state.",
  },
  {
    num: "05",
    title: "Weekly scorecard, not quarterly review",
    body:
      "Satisfaction, resolution time and first-contact resolution reported every week to your named sponsor — with a monthly outcome narrative you can take upstairs.",
    proof: "Weekly sign-off. Monthly narrative.",
  },
  {
    num: "06",
    title: "Compliance-first, from day one",
    body:
      "Clean-desk floors, role-based access, SOC 2 and ISO-aligned controls and sector-specific governance — baked into the delivery pattern, not retro-fitted later.",
    proof: "Governance before go-live.",
  },
];

const EASE = [0.22, 1, 0.36, 1] as const;

export default function WhyBrands() {
  return (
    <section className="relative py-32">
      <div className="relative mx-auto max-w-[1360px] px-6 lg:px-10 lg:pr-[140px]">
        {/* Section header — centered stack: eyebrow → headline → description. */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-120px" }}
          transition={{ duration: 0.8, ease: EASE }}
          className="flex flex-col items-center text-center"
        >
          <div className="text-eyebrow mb-5" style={{ color: "#FFFFFF" }}>
            Why Telesix
          </div>
          <h2
            className="headline text-[44px] md:text-[64px] lg:text-[72px] text-white leading-[1.02] tracking-[-0.02em] max-w-[1100px]"
            style={{ fontWeight: 800 }}
          >
            Why brands choose{" "}
            <span className="font-extrabold bg-gradient-to-r from-[#3D50D0] to-[#488865] bg-clip-text text-transparent">
              Telesix.
            </span>
          </h2>
          <p className="mt-5 text-[16px] md:text-[18px] leading-snug text-white/70">
            &ldquo;Six reasons, one accountable partner.&rdquo;
          </p>
          <p className="mt-6 text-white/65 text-[15px] md:text-[16px] leading-[1.7] max-w-[620px] font-light">
            Enterprises pick Telesix when they want human expertise and
            intelligent automation held together by one named owner — and
            the six reasons below are how that promise shows up, week after
            week.
          </p>
        </motion.div>

        {/* 3×2 grid — one-time stagger reveal on viewport entry. */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {points.map((p, i) => (
            <motion.article
              key={p.num}
              initial={{ opacity: 0, y: 60, scale: 0.94 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: 0.7,
                delay: i * 0.18,
                ease: EASE,
              }}
              whileHover={{ y: -6 }}
              className="group relative rounded-2xl overflow-hidden"
              style={{
                // Frosted white glass — translucent ivory fill, thin
                // white border, soft backdrop blur. No jewel tint.
                background: "rgba(255, 255, 255, 0.06)",
                border: "1px solid rgba(255, 255, 255, 0.15)",
                backdropFilter: "blur(16px)",
                WebkitBackdropFilter: "blur(16px)",
                boxShadow:
                  "0 20px 40px -20px rgba(0,0,0,0.5), inset 0 1px 0 rgba(255,255,255,0.08)",
              }}
            >
              {/* Vertical white accent bar — runs down the left side,
                  thickens slightly on hover. Index-neutral. */}
              <span
                aria-hidden
                className="absolute left-0 top-0 bottom-0 w-[2px] transition-all duration-500 group-hover:w-[3px]"
                style={{
                  background: "rgba(255, 255, 255, 0.4)",
                }}
              />

              <div className="relative p-7 pl-9">
                <h3 className="text-white font-semibold text-[20px] leading-tight mt-3">
                  {p.title}
                </h3>
                <p className="mt-3 text-white/65 text-[13.5px] leading-[1.65]">
                  {p.body}
                </p>
                <div className="mt-6 pt-4 border-t border-white/10">
                  <span className="text-[10.5px] tracking-[0.22em] uppercase font-semibold text-white/85">
                    {p.proof}
                  </span>
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        {/* Six-dot strip — brand doc pg 33 quiet signature, now in
            uniform white so it reads as a structural accent rather than
            a palette swatch. */}
        <motion.div
          initial={{ opacity: 0, scaleX: 0 }}
          whileInView={{ opacity: 1, scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.3, ease: EASE }}
          className="mt-14 flex items-center justify-center origin-center"
        >
          <div className="flex gap-[3px] rounded-full overflow-hidden w-[220px] h-[4px]">
            {[0, 1, 2, 3, 4, 5].map((i) => (
              <span
                key={i}
                className="flex-1"
                style={{ background: "rgba(255, 255, 255, 0.45)" }}
              />
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
