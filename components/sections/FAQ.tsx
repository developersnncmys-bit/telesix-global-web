"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import WorldMapBackground from "../WorldMapBackground";
import { useSharedLightDark } from "../SharedLightDarkProvider";

const faqs = [
  {
    q: "How does Telesix combine AI and people?",
    a: "The AI handles repetitive questions instantly, and writes a handover note for every complex case so your customer never repeats themselves.",
  },
  { q: "Can you work in our brand voice?", a: "Yes — we train the AI on your tone, policies and help center before go-live." },
  { q: "Which channels do you support?", a: "Voice, chat, email, and in-app messaging. We can add SMS and WhatsApp on request." },
  { q: "How fast can you start?", a: "Most pilots launch in 2–3 weeks. A full ramp takes 4–8 weeks depending on channel mix." },
  { q: "How is pricing calculated?", a: "Outcome based: you pay per resolved conversation or qualified lead. A flat retainer covers the delivery manager." },
  { q: "How do you keep our customer data secure?", a: "SOC 2-aligned controls, access-restricted floors, no personal phones on the floor, and region-locked data processing." },
];

export default function FAQ() {
  const [open, setOpen] = useState<number | null>(0);
  const theme = useSharedLightDark();

  if (!theme) {
    return <StaticFAQ open={open} setOpen={setOpen} />;
  }

  const { textStrong, textAccent, textMuted, textFaint, divider, dotsLightOpacity, dotsDarkOpacity } = theme;

  return (
    <section id="dark-again" className="relative py-28 overflow-hidden">
      {/* Dark-state gradient — sits ABOVE the provider's flat Espresso fill
          and BELOW the dot overlays, so the section matches the body's
          Espresso→black gradient once the shared light→dark snap resolves.
          Fully transparent in the light state, so the ivory→dark crossfade
          is unaffected. */}
      {/* No dedicated dark overlay — the SharedLightDarkProvider owns
          both the dark bgColor AND the sapphire/amethyst atmospheric
          glows now, so FAQ just needs to be transparent and the shared
          treatment shows through. Painting black here would hide the
          provider's glows and make FAQ read differently from the
          other dark sections. */}
      {/* Shared bg is behind. Dots crossfade with the theme. */}
      <motion.div style={{ opacity: dotsLightOpacity }} className="absolute inset-0">
        <WorldMapBackground className="absolute inset-0 w-full h-full" dotFill="#181B3C" dotOpacity={0.045} />
      </motion.div>
      <motion.div style={{ opacity: dotsDarkOpacity }} className="absolute inset-0">
        <WorldMapBackground className="absolute inset-0 w-full h-full" />
      </motion.div>

      <div className="relative mx-auto max-w-[1280px] px-6 lg:px-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        {/* Left column — F.A.Q lockup + one-line intro, sticky so it stays
            anchored while the long list scrolls. */}
        <div className="lg:col-span-3 lg:sticky lg:top-28">
          <motion.h2
            style={{ color: textStrong, fontFamily: "var(--font-hero), system-ui, sans-serif" }}
            className="text-[72px] md:text-[96px] leading-[0.95] tracking-[-0.03em] font-bold"
          >
            F.A.Q
          </motion.h2>
          <motion.p style={{ color: textMuted }} className="mt-6 max-w-[220px] text-sm leading-relaxed">
            Straightforward answers, so you can move forward with confidence.
          </motion.p>
        </div>

        {/* Middle column — the list itself. Number · question · dot. The
            dot is the open/closed affordance (solid when open, faint when
            closed) rather than the old ± glyph. */}
        <motion.div
          style={{ borderColor: divider }}
          className="lg:col-span-6 divide-y border-y"
        >
          {faqs.map((f, i) => {
            const isOpen = open === i;
            return (
              <motion.div key={i} style={{ borderColor: divider }}>
                <button
                  onClick={() => setOpen(isOpen ? null : i)}
                  className="w-full flex items-center gap-6 py-5 text-left"
                >
                  <motion.span style={{ color: textFaint }} className="text-[11px] tracking-[0.2em] w-8">
                    {String(i + 1).padStart(2, "0")}
                  </motion.span>
                  <motion.span
                    style={{ color: textStrong }}
                    className={`flex-1 text-[16px] ${isOpen ? "font-semibold" : "font-normal"}`}
                  >
                    {f.q}
                  </motion.span>
                  {/* Status dot — filled & slightly larger when open, hollow
                      hairline otherwise. Pure visual; keeps row height stable. */}
                  <motion.span
                    aria-hidden
                    style={{
                      backgroundColor: isOpen ? textStrong : "transparent",
                      borderColor: textFaint,
                    }}
                    className={`inline-block rounded-full border ${isOpen ? "w-2.5 h-2.5" : "w-1.5 h-1.5"}`}
                  />
                </button>
                {isOpen && (
                  <motion.div style={{ color: textMuted }} className="pb-6 pl-14 pr-8 text-[13px] leading-relaxed">
                    {f.a}
                  </motion.div>
                )}
              </motion.div>
            );
          })}
        </motion.div>

        {/* Right column — contact fallback, lightly weighted so it reads as
            a caption, not a second CTA. */}
        <div className="lg:col-span-3 lg:sticky lg:top-28">
          <motion.p
            style={{ color: textStrong }}
            className="text-[15px] leading-[1.45] max-w-[220px]"
          >
            Still have questions? Our team is here to help.
          </motion.p>
          <motion.a
            href="mailto:hello@telesixglobal.com"
            style={{ color: textAccent }}
            className="mt-8 inline-flex items-center text-[11px] tracking-[0.3em] uppercase font-semibold"
          >
            Email us
          </motion.a>
        </div>
      </div>
    </section>
  );
}

/* Dark-only fallback if rendered outside the shared provider. */
function StaticFAQ({ open, setOpen }: { open: number | null; setOpen: (n: number | null) => void }) {
  return (
    <section id="dark-again" className="relative py-28 overflow-hidden">
      <WorldMapBackground className="absolute inset-0 w-full h-full" />
      <div className="relative mx-auto max-w-[1280px] px-6 lg:px-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        <div className="lg:col-span-3 lg:sticky lg:top-28">
          <h2
            style={{ fontFamily: "var(--font-hero), system-ui, sans-serif" }}
            className="text-[72px] md:text-[96px] leading-[0.95] tracking-[-0.03em] font-bold text-white"
          >
            F.A.Q
          </h2>
          <p className="mt-6 max-w-[220px] text-white/55 text-sm leading-relaxed">
            Straightforward answers, so you can move forward with confidence.
          </p>
        </div>
        <div className="lg:col-span-6 divide-y divide-white/10 border-y border-white/10">
          {faqs.map((f, i) => {
            const isOpen = open === i;
            return (
              <div key={i}>
                <button
                  onClick={() => setOpen(isOpen ? null : i)}
                  className="w-full flex items-center gap-6 py-5 text-left"
                >
                  <span className="text-[11px] tracking-[0.2em] text-white/40 w-8">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className={`flex-1 text-white text-[16px] ${isOpen ? "font-semibold" : "font-normal"}`}>
                    {f.q}
                  </span>
                  <span
                    aria-hidden
                    className={`inline-block rounded-full border border-white/40 ${isOpen ? "w-2.5 h-2.5 bg-white" : "w-1.5 h-1.5"}`}
                  />
                </button>
                {isOpen && (
                  <div className="pb-6 pl-14 pr-8 text-white/60 text-[13px] leading-relaxed">{f.a}</div>
                )}
              </div>
            );
          })}
        </div>
        <div className="lg:col-span-3 lg:sticky lg:top-28">
          <p className="text-[15px] leading-[1.45] text-white max-w-[220px]">
            Still have questions? Our team is here to help.
          </p>
          <a
            href="mailto:hello@telesixglobal.com"
            className="mt-8 inline-flex items-center text-[11px] tracking-[0.3em] uppercase font-semibold text-brand-gold"
          >
            Email us
          </a>
        </div>
      </div>
    </section>
  );
}
