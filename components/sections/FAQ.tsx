"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import WorldMapBackground from "../WorldMapBackground";
import { useSharedLightDark } from "../SharedLightDarkProvider";

const faqs = [
  {
    q: "What SLAs do you commit to, and how are they reported?",
    a: "Service-level agreements are set per engagement — typical commitments cover first-response time, resolution time, quality score and compliance adherence. Reported every week to your named sponsor; a monthly outcome narrative rolls up the four-week pattern with variance commentary.",
  },
  {
    q: "What is your security and compliance posture?",
    a: "SOC 2 Type II controls, ISO 27001-aligned information security, PCI DSS for payment flows, and HIPAA-aligned handling for healthcare engagements. Access-restricted floors, role-based access control, no personal devices on the delivery floor, and region-locked data processing by default.",
  },
  {
    q: "How do you handle data residency across regions?",
    a: "Data is processed in the region of your choice — US, EU, UK, India, Philippines — with no cross-border transfer unless contractually authorised. Delivery centres in each region are staffed locally; follow-the-sun handovers pass workload metadata only, never raw customer data.",
  },
  {
    q: "What's the onboarding and transition timeline?",
    a: "Most engagements reach steady-state inside 90 days — pilot in 2–3 weeks, phased ramp over 6–10 weeks, full operational handover by day 90. Each milestone has a named deliverable and a documented sign-off; no big-bang cutovers.",
  },
  {
    q: "How does your commercial model work?",
    a: "Three options: per-seat (traditional FTE pricing), per-outcome (resolved conversation, qualified lead, processed record), or hybrid (seat-covered baseline + outcome-based upside). Delivery management is always a flat retainer so ownership isn't tied to volume.",
  },
  {
    q: "Do you offshore, nearshore or onshore?",
    a: "All three — you pick the mix. Onshore for regulated-sector escalations and premium brand voice; nearshore for timezone-aligned mid-market work; offshore for scale economics on back-office processing. Most clients run a blended delivery footprint by capability.",
  },
  {
    q: "How do you integrate with our existing tech stack?",
    a: "Standard connectors into every major CRM, telephony platform, ticketing system and data warehouse — plus API-first integration for in-house tooling. Our AI layer sits alongside your stack, not inside it; no forced platform migrations.",
  },
];

export default function FAQ() {
  const [open, setOpen] = useState<number | null>(0);
  const theme = useSharedLightDark();

  if (!theme) {
    return <StaticFAQ open={open} setOpen={setOpen} />;
  }

  const { textStrong, textAccent, textMuted, textFaint, divider, dotsLightOpacity, dotsDarkOpacity } = theme;

  return (
    <section id="dark-again" className="relative py-28 overflow-hidden" style={{ background: "#000000" }}>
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
            style={{ fontFamily: "var(--font-hero), system-ui, sans-serif" }}
            className="text-[72px] md:text-[96px] leading-[0.95] tracking-[-0.03em] font-bold bg-gradient-to-r from-[#3D50D0] to-white bg-clip-text text-transparent"
          >
            F.A.Q
          </motion.h2>
          <motion.p style={{ color: "rgba(255,255,255,0.65)" }} className="mt-6 max-w-[220px] text-sm leading-relaxed">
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
                  <motion.span style={{ color: "rgba(255,255,255,0.5)" }} className="text-[11px] tracking-[0.2em] w-8">
                    {String(i + 1).padStart(2, "0")}
                  </motion.span>
                  <motion.span
                    style={{ color: "#FFFFFF" }}
                    className={`flex-1 text-[16px] ${isOpen ? "font-semibold" : "font-normal"}`}
                  >
                    {f.q}
                  </motion.span>
                  {/* Status dot — filled & slightly larger when open, hollow
                      hairline otherwise. Pure visual; keeps row height stable. */}
                  <motion.span
                    aria-hidden
                    style={{
                      backgroundColor: isOpen ? "#FFFFFF" : "transparent",
                      borderColor: "rgba(255,255,255,0.5)",
                    }}
                    className={`inline-block rounded-full border ${isOpen ? "w-2.5 h-2.5" : "w-1.5 h-1.5"}`}
                  />
                </button>
                {isOpen && (
                  <motion.div style={{ color: "rgba(255,255,255,0.65)" }} className="pb-6 pl-14 pr-8 text-[13px] leading-relaxed">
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
            style={{ color: "#FFFFFF" }}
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
