"use client";

import { motion } from "framer-motion";

/* Each reason carries the colour of the capability / core value it
   expresses. Brand doc §2.1 + §4.3: each capability keeps its colour
   everywhere it appears, so these jewel markers tie the "why" back
   to the six-node mark. */
const points = [
  {
    num: "01",
    title: "One point of contact",
    body:
      "A dedicated delivery manager owns your account, from transition to every weekly report.",
    proof: "One owner. Six capabilities.",
    color: "#3D50D0", // Sapphire · Contact Centre & CX
  },
  {
    num: "02",
    title: "A named AI capability",
    body:
      "AI that reads, routes and resolves, working alongside trained people — not instead of them.",
    proof: "Human expertise. AI scale.",
    color: "#6541BB", // Amethyst · Artificial Intelligence
  },
  {
    num: "03",
    title: "Outcome based pricing",
    body:
      "Pay for results such as resolved conversations and qualified leads, not just seats.",
    proof: "You buy outcomes, not hours.",
    color: "#9C2A4C", // Ruby · Transaction Processing
  },
  {
    num: "04",
    title: "Fast, measured transition",
    body:
      "A clear week-by-week ramp-up plan, so your customers never feel the switch.",
    proof: "Live inside a quarter.",
    color: "#C8A855", // Royal Gold · Digital Transformation & Automation
  },
  {
    num: "05",
    title: "Quality you can measure",
    body:
      "Satisfaction, resolution time and first contact resolution — reported every week.",
    proof: "Weekly scorecard, not quarterly review.",
    color: "#437A8F", // Teal Stone · Analytics & Intelligence
  },
  {
    num: "06",
    title: "Security by design",
    body:
      "Controlled access, clean-desk floors and careful data handling, designed in from day one.",
    proof: "Governance before go-live.",
    color: "#488865", // Emerald · Trust, Safety & Compliance
  },
];

const EASE = [0.22, 1, 0.36, 1] as const;

/* --- WhyBrands — redesigned.
       Clean non-sticky section with a proper 3×2 grid. Cards stagger in
       once on viewport entry (whileInView) instead of being tied to
       scrollYProgress — so the grid STAYS aligned at every scroll
       position (the previous scroll-driven Y stagger made cards float
       at different heights depending on scroll, which looked messy).

       Each row of 3 is one visual "band" — numbered index on the left,
       jewel vertical accent bar beside it, then title + body + proof
       stacked. Frosted dark fill with a thin jewel border and soft
       outer bloom keeps the brand palette signature visible. */

export default function WhyBrands() {
  return (
    <section className="relative py-32">
      <div className="relative mx-auto max-w-[1360px] px-6 lg:px-10 lg:pr-[140px]">
        {/* Section header — centered stack: eyebrow → headline → pull-quote → description. */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-120px" }}
          transition={{ duration: 0.8, ease: EASE }}
          className="flex flex-col items-center text-center"
        >
          <div className="text-eyebrow mb-5" style={{ color: "#C8A855" }}>
            Why Telesix
          </div>
          <h2
            className="headline text-[44px] md:text-[64px] lg:text-[72px] text-brand-ivory leading-[1.02] tracking-[-0.02em] max-w-[1100px]"
            style={{ fontWeight: 800 }}
          >
            Why brands choose{" "}
            <span style={{ color: "#9C2A4C" }} className="font-light">
              Telesix.
            </span>
          </h2>
          <p
            className="mt-5 italic text-[16px] md:text-[18px] leading-snug"
            style={{ color: "#9C2A4C" }}
          >
            &ldquo;Six reasons, one accountable partner.&rdquo;
          </p>
          <p className="mt-6 text-brand-ivory/65 text-[15px] md:text-[16px] leading-[1.7] max-w-[620px] font-light">
            Enterprises pick Telesix when they want human expertise and
            intelligent automation held together by one named owner — and
            the six reasons below are how that promise shows up, week after
            week.
          </p>
        </motion.div>

        {/* 3×2 grid — one-time stagger reveal on viewport entry. Each
            card fades + rises + scales up slightly, delayed per index
            so they cascade in. */}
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
                perspective: 1000,
                transformStyle: "preserve-3d",
                background: "rgba(14, 10, 18, 0.5)",
                border: `1px solid ${p.color}40`,
                backdropFilter: "blur(16px)",
                WebkitBackdropFilter: "blur(16px)",
                boxShadow: `0 20px 60px -30px ${p.color}55, inset 0 1px 0 rgba(255,255,255,0.05)`,
              }}
            >
              {/* Vertical jewel accent bar — runs down the left side of
                  the card, colour-coding each reason. */}
              <span
                aria-hidden
                className="absolute left-0 top-0 bottom-0 w-[3px] transition-all duration-500 group-hover:w-[5px]"
                style={{
                  background: p.color,
                  boxShadow: `0 0 18px ${p.color}aa`,
                }}
              />

              <div className="relative p-7 pl-9">
                <h3 className="text-brand-ivory font-semibold text-[20px] leading-tight mt-3">
                  {p.title}
                </h3>
                <p className="mt-3 text-brand-ivory/65 text-[13.5px] leading-[1.65]">
                  {p.body}
                </p>
                <div className="mt-6 pt-4 border-t border-white/10">
                  <span
                    className="text-[10.5px] tracking-[0.22em] uppercase font-semibold"
                    style={{ color: p.color }}
                  >
                    {p.proof}
                  </span>
                </div>
              </div>

              {/* Subtle corner glow on hover */}
              <span
                aria-hidden
                className="pointer-events-none absolute -bottom-20 -right-20 h-48 w-48 rounded-full opacity-0 group-hover:opacity-35 transition-opacity duration-500 blur-3xl"
                style={{ background: p.color }}
              />
            </motion.article>
          ))}
        </div>

        {/* Six jewel strip — brand doc pg 33 quiet signature */}
        <motion.div
          initial={{ opacity: 0, scaleX: 0 }}
          whileInView={{ opacity: 1, scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.3, ease: EASE }}
          className="mt-14 flex items-center justify-center origin-center"
        >
          <div className="flex gap-[2px] rounded-full overflow-hidden w-[220px] h-[4px]">
            {[
              "#3D50D0",
              "#6541BB",
              "#9C2A4C",
              "#C8A855",
              "#488865",
              "#437A8F",
            ].map((c) => (
              <span key={c} className="flex-1" style={{ background: c }} />
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
