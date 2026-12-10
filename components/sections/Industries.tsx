"use client";

import { motion } from "framer-motion";

/* Industries — rebuilt as a full 10-tile grid for the B2B BPO pivot
   (Dec 2026). Replaces the earlier icon-wall; each tile now carries a
   one-line specialisation and a representative outcome metric, matching
   the Industry Expertise pattern used by Concentrix and TP home pages. */

type Industry = {
  name: string;
  spec: string;
  metric: string;
  icon: () => React.ReactElement;
  hex: string;
};

const EASE = [0.22, 1, 0.36, 1] as const;

const INDUSTRIES: Industry[] = [
  {
    name: "Banking & Financial Services",
    spec: "Regulated-grade dispute, fraud and onboarding support — full chain-of-custody auditing.",
    metric: "46% first-contact resolution uplift",
    icon: Bank,
    hex: "#3D50D0",
  },
  {
    name: "Healthcare",
    spec: "HIPAA-aligned patient scheduling, claims and clinical back-office — multilingual, 24/7.",
    metric: "$0 compliance incidents · 36 months",
    icon: Heart,
    hex: "#488865",
  },
  {
    name: "Retail & eCommerce",
    spec: "Peak-season conversation handling, returns and loyalty operations at D2C scale.",
    metric: "57% digital-support scaling",
    icon: Bag,
    hex: "#9C2A4C",
  },
  {
    name: "Technology",
    spec: "L1–L3 technical support, onboarding and renewals for SaaS and consumer tech brands.",
    metric: "38% conversion lift via AI routing",
    icon: Cloud,
    hex: "#6541BB",
  },
  {
    name: "Travel & Hospitality",
    spec: "Disruption-day surge handling, loyalty and refund operations — around the clock, every clock.",
    metric: "95.8% CSAT in 6 months",
    icon: Plane,
    hex: "#437A8F",
  },
  {
    name: "Telecom & Media",
    spec: "Churn-saves, activation and content-moderation operations for carriers and streaming platforms.",
    metric: "22% churn-save improvement",
    icon: Signal,
    hex: "#C8A855",
  },
  {
    name: "Insurance",
    spec: "First-notice-of-loss, claims adjudication and renewals, run with regulated-sector governance.",
    metric: "$1.8M claims automation savings",
    icon: Shield,
    hex: "#3D50D0",
  },
  {
    name: "Energy & Utilities",
    spec: "Outage-response operations, billing dispute handling and field-dispatch coordination at municipal scale.",
    metric: "4-min average outage comms",
    icon: Bolt,
    hex: "#C8A855",
  },
  {
    name: "Logistics & Supply Chain",
    spec: "Shipment-exception handling, carrier reconciliation and back-office processing for 3PL and freight.",
    metric: "99.4% same-day exception clearance",
    icon: Truck,
    hex: "#437A8F",
  },
  {
    name: "Public Sector",
    spec: "Citizen-services contact centres, benefits intake and secure document processing — cleared staff.",
    metric: "Dedicated cleared-staff delivery",
    icon: Gov,
    hex: "#488865",
  },
];

export default function Industries() {
  return (
    <section className="relative py-20 lg:py-24 overflow-hidden">
      {/* Background intentionally transparent — the shared ScrollBackground
          sapphire-glass image shows through this section. */}


      <div className="relative mx-auto max-w-[1360px] px-6 lg:px-10">
        {/* TP-style centered header — eyebrow → headline → description,
            all center-aligned in one single column instead of the
            previous 2-column grid. */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: EASE }}
          className="flex flex-col items-center text-center mb-16"
        >
          <div
            className="text-eyebrow mb-5"
            style={{ color: "#FFFFFF" }}
          >
            Industries we serve
          </div>
          <h2
            className="headline text-[40px] md:text-[52px] lg:text-[60px] leading-[1.05] tracking-[-0.02em] text-white max-w-[1100px]"
            style={{ fontWeight: 600 }}
          >
            Deep expertise, people, processes and regulated-grade delivery,{" "}
            <span className="font-extrabold bg-gradient-to-r from-[#3D50D0] to-[#488865] bg-clip-text text-transparent">
              orchestrated as one.
            </span>
          </h2>
          <p className="mt-6 text-white/75 text-[15px] leading-[1.7] max-w-[620px] font-light">
            Ten industries where we run named enterprise operations today,
            each with its own sector-specific governance, language mix and
            SLA profile. Built for the complexity of your vertical — not
            adapted to it.
          </p>
        </motion.div>

        {/* 10 editorial glass cards — left-aligned content, jewel-tinted
            icon badge + numbered corner, per-industry jewel glow on hover,
            arrow CTA that slides in. Richer than a flat glass card. */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-5 items-stretch">
          {INDUSTRIES.map((ind, i) => {
            const Icon = ind.icon;
            return (
              <motion.article
                key={ind.name}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.55, delay: (i % 5) * 0.06, ease: EASE }}
                whileHover={{ y: -6 }}
                className="group relative rounded-2xl overflow-hidden h-full flex flex-col p-6 transition-all duration-500"
                style={{
                  background:
                    "linear-gradient(145deg, rgba(255,255,255,0.06) 0%, rgba(255,255,255,0.025) 100%)",
                  border: "1px solid rgba(255, 255, 255, 0.12)",
                  backdropFilter: "blur(16px)",
                  WebkitBackdropFilter: "blur(16px)",
                }}
              >
                {/* Top accent strip — thin white bar across the top edge */}
                <span
                  aria-hidden
                  className="absolute top-0 left-0 right-0 h-[2px] opacity-40 group-hover:opacity-80 transition-opacity duration-500"
                  style={{
                    background:
                      "linear-gradient(90deg, rgba(255,255,255,0.9) 0%, rgba(255,255,255,0) 90%)",
                  }}
                />

                {/* Header row — bare icon + number indicator (no icon tile) */}
                <div className="relative flex items-start justify-between mb-6">
                  <div className="text-white transition-transform duration-500 group-hover:scale-110 origin-left [&>svg]:w-7 [&>svg]:h-7">
                    <Icon />
                  </div>
                  <span
                    className="text-[10px] font-mono font-semibold tracking-[0.18em] mt-1"
                    style={{ color: "rgba(255,255,255,0.3)" }}
                  >
                    {String(i + 1).padStart(2, "0")}
                  </span>
                </div>

                {/* Title */}
                <h3 className="relative text-white font-semibold text-[15px] md:text-[16px] uppercase tracking-[0.06em] leading-[1.25] mb-3 min-h-[42px]">
                  {ind.name}
                </h3>

                {/* Description */}
                <p className="relative text-white/60 text-[12.5px] leading-[1.6] font-light mb-6 flex-1">
                  {ind.spec}
                </p>

                {/* Metric + arrow — arrow slides in on hover */}
                <div
                  className="relative pt-4 border-t flex items-center justify-between gap-3"
                  style={{ borderColor: "rgba(255,255,255,0.1)" }}
                >
                  <span className="text-[9.5px] uppercase tracking-[0.15em] font-semibold flex-1 text-white/85">
                    {ind.metric}
                  </span>
                  <svg
                    width="14"
                    height="14"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="shrink-0 text-white opacity-0 -translate-x-1 transition-all duration-500 group-hover:opacity-100 group-hover:translate-x-0"
                  >
                    <path d="M5 12h14M13 5l7 7-7 7" />
                  </svg>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* Icons — thin-stroke, currentColor for jewel tinting */
function Bank()  { return (<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M3 10l9-6 9 6" /><path d="M5 10v9M9 10v9M15 10v9M19 10v9M3 21h18" /></svg>); }
function Heart() { return (<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 21s-7-4.5-9.5-9A5.5 5.5 0 0 1 12 7a5.5 5.5 0 0 1 9.5 5c-2.5 4.5-9.5 9-9.5 9z" /></svg>); }
function Bag()   { return (<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M4 7h16l-1.5 13a2 2 0 0 1-2 1.8H7.5a2 2 0 0 1-2-1.8L4 7z" /><path d="M9 7V5a3 3 0 0 1 6 0v2" /></svg>); }
function Cloud() { return (<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M7 18a5 5 0 1 1 1-9.9A6 6 0 0 1 19 10a4 4 0 0 1-1 8H7z" /></svg>); }
function Plane() { return (<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 3 2 11l7 2 2 7 10-17z" /></svg>); }
function Signal(){ return (<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M4 19h2v2H4zM9 15h2v6H9zM14 11h2v10h-2zM19 6h2v15h-2z" /></svg>); }
function Shield(){ return (<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 2l9 4v6c0 5-3.8 9.3-9 10-5.2-.7-9-5-9-10V6l9-4z" /></svg>); }
function Bolt()  { return (<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M13 2 3 14h7l-1 8 11-13h-8l1-7z" /></svg>); }
function Truck() { return (<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M3 7h12v10H3zM15 10h4l2 3v4h-6" /><circle cx="7" cy="18" r="2" /><circle cx="17" cy="18" r="2" /></svg>); }
function Gov()   { return (<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M3 10h18M5 10l7-7 7 7M6 10v9M10 10v9M14 10v9M18 10v9M3 21h18" /></svg>); }

