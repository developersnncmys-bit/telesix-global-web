"use client";

import { motion } from "framer-motion";
import { useRef } from "react";
import { useGsapReveal } from "@/lib/useGsapReveal";

/* NextSteps — Cisco-style "Take your next steps" closing block, sits
   above the Footer as a secondary CTA strip. Centered headline + two
   rounded-full pill buttons. Dark gradient that ends at the same
   amethyst-ink (#171738) the Footer begins at, so the seam between
   the two sections is invisible — the page winds down as one
   continuous dark chapter. */

const EASE = [0.22, 1, 0.36, 1] as const;

export default function NextSteps() {
  const sectionRef = useRef<HTMLElement>(null);
  useGsapReveal(sectionRef);

  return (
    <section
      ref={sectionRef}
      className="relative pt-24 lg:pt-32 pb-8 lg:pb-10 overflow-hidden"
      style={{ background: "#000000" }}
    >
      <div
        data-parallax
        data-parallax-speed="0.4"
        aria-hidden="true"
        className="pointer-events-none absolute left-[6%] top-[20%] h-[320px] w-[320px] rounded-full blur-[130px] z-0"
        style={{
          background:
            "radial-gradient(circle, rgba(61,80,208,0.14) 0%, transparent 70%)",
        }}
      />
      <div
        data-parallax
        data-parallax-speed="0.6"
        aria-hidden="true"
        className="pointer-events-none absolute right-[8%] bottom-[15%] h-[360px] w-[360px] rounded-full blur-[130px] z-0"
        style={{
          background:
            "radial-gradient(circle, rgba(80,200,120,0.10) 0%, transparent 70%)",
        }}
      />
      <div className="relative mx-auto max-w-[1280px] px-6 lg:px-10 flex flex-col md:flex-row md:items-center md:justify-between gap-10">
        <motion.h2
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: EASE }}
          className="headline text-[32px] md:text-[42px] lg:text-[52px] text-white leading-[1.03] tracking-[-0.02em]"
          style={{ fontWeight: 700 }}
        >
          Take your next step
        </motion.h2>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7, delay: 0.12, ease: EASE }}
          className="flex flex-wrap items-center gap-3 shrink-0"
        >
          {/* Primary — filled white, 10px corners. On hover: softens to
              ivory so the user gets a clear state change without losing
              the white-pill shape against the dark surface. */}
          <a
            href="#capabilities"
            className="inline-flex items-center justify-center rounded-[10px] px-8 py-3.5 text-[15px] font-semibold text-[#0A0810] bg-white hover:bg-[#F4ECDC] transition-colors"
          >
            Explore our services
          </a>

          {/* Secondary — outlined white, 10px corners. Background kept
              as a Tailwind utility (NOT inline style) so hover:bg-white/10
              can actually take effect — inline style would otherwise
              beat the :hover variant on specificity. */}
          <a
            href="#enquiry"
            className="inline-flex items-center justify-center rounded-[10px] px-8 py-3.5 text-[15px] font-semibold text-white bg-transparent hover:bg-white/10 transition-colors"
            style={{ border: "1px solid rgba(255,255,255,0.3)" }}
          >
            Start your enquiry
          </a>
        </motion.div>
      </div>
    </section>
  );
}
