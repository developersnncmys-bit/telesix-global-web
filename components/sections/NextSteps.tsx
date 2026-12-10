"use client";

import { motion } from "framer-motion";

/* NextSteps — Cisco-style "Take your next steps" closing block, sits
   above the Footer as a secondary CTA strip. Centered headline + two
   rounded-full pill buttons. Dark gradient bg with a soft sapphire +
   amethyst glow on the floor, matching the rest of the post-hero
   chapter so the transition into the white Footer feels intentional. */

const EASE = [0.22, 1, 0.36, 1] as const;

export default function NextSteps() {
  return (
    <section
      className="relative py-24 lg:py-28 overflow-hidden"
      style={{
        // Vertical dark gradient — pure black top, deep sapphire-ink
        // middle, slightly-amethyst ink at the floor.
        background:
          "linear-gradient(180deg, #000000 0%, #000000 35%, #0B0E1C 70%, #171738 100%)",
      }}
    >
      {/* Floor radial glows — sapphire left, amethyst right */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            "radial-gradient(60% 55% at 20% 100%, rgba(61, 80, 208, 0.35) 0%, rgba(61, 80, 208, 0) 70%), radial-gradient(55% 50% at 80% 100%, rgba(101, 65, 187, 0.30) 0%, rgba(101, 65, 187, 0) 70%)",
        }}
      />

      <div className="relative mx-auto max-w-[1280px] px-6 lg:px-10 flex flex-col items-center text-center">
        <motion.h2
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: EASE }}
          className="headline text-[40px] md:text-[56px] lg:text-[68px] text-white leading-[1.03] tracking-[-0.02em]"
          style={{ fontWeight: 700 }}
        >
          Take your next step
        </motion.h2>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7, delay: 0.12, ease: EASE }}
          className="mt-10 flex flex-wrap items-center justify-center gap-3"
        >
          {/* Primary — filled white, 10px corners */}
          <a
            href="#capabilities"
            className="inline-flex items-center justify-center rounded-[10px] px-8 py-3.5 text-[15px] font-semibold transition-colors"
            style={{
              background: "#FFFFFF",
              color: "#0A0810",
            }}
          >
            Explore our services
          </a>

          {/* Secondary — outlined white, 10px corners */}
          <a
            href="#enquiry"
            className="inline-flex items-center justify-center rounded-[10px] px-8 py-3.5 text-[15px] font-semibold text-white transition-colors hover:bg-white/10"
            style={{
              background: "transparent",
              border: "1px solid rgba(255,255,255,0.3)",
            }}
          >
            Start your enquiry
          </a>
        </motion.div>
      </div>
    </section>
  );
}
