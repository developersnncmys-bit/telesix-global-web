"use client";

import { motion } from "framer-motion";

/* Six capabilities — now presented as a declarative services grid
   (B2B BPO pivot, Dec 2026). Removed: the 500vh sticky carousel,
   useSimTime clock eyebrow, scroll-driven card rotations. Each card
   now reads as an enterprise services tile with number, icon, title,
   and a buyer-focused outcome description. */

const EASE = [0.22, 1, 0.36, 1] as const;

const capabilities = [
  {
    num: "01",
    title: "Contact Centre & CX",
    body:
      "Voice, chat, email and social — omnichannel customer service run in your customers' time zone, with weekly scorecards per queue and named owner accountability.",
    icon: Headset,
    hex: "#3D50D0",
    shadow: "rgba(61,80,208,0.55)",
  },
  {
    num: "02",
    title: "Artificial Intelligence",
    body:
      "Production AI agents that resolve routine tickets, summarise complex ones, and brief your experts in seconds. Human-in-the-loop by default, auditable by design.",
    icon: Spark,
    hex: "#6541BB",
    shadow: "rgba(101,65,187,0.55)",
  },
  {
    num: "03",
    title: "Transaction Processing",
    body:
      "High-volume orders, claims, invoices and records processed accurately at month-end scale, with full SLA reporting and reconciliation trails.",
    icon: Transact,
    hex: "#9C2A4C",
    shadow: "rgba(156,42,76,0.55)",
  },
  {
    num: "04",
    title: "Digital Transformation & Automation",
    body:
      "Manual workflows replaced with audited automations — intake through reporting — run and governed by the same team that handles the exceptions.",
    icon: Gears,
    hex: "#C8A855",
    shadow: "rgba(200,168,85,0.55)",
  },
  {
    num: "05",
    title: "Trust, Safety & Compliance",
    body:
      "Policy enforcement, content moderation, fraud controls and audit trails — designed in from day one, not bolted on after the first incident.",
    icon: Shield,
    hex: "#488865",
    shadow: "rgba(72,136,101,0.55)",
  },
  {
    num: "06",
    title: "Analytics & Intelligence",
    body:
      "Every conversation and transaction measured. Weekly reports flag what to fix next. Dashboards wired into your BI stack, not a walled portal.",
    icon: Bars,
    hex: "#437A8F",
    shadow: "rgba(67,122,143,0.55)",
  },
];

export default function EverythingOneTeam() {
  return (
    <section className="relative py-24 lg:py-28">
      <div className="relative mx-auto max-w-[1280px] px-6 lg:px-10">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: EASE }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end mb-14"
        >
          <div className="lg:col-span-7">
            <div className="text-eyebrow mb-5" style={{ color: "#FFFFFF" }}>
              What we do
            </div>
            <motion.h2
              style={{ color: "#FFFFFF", fontWeight: 800 }}
              className="headline text-[40px] md:text-[52px] lg:text-[60px] leading-[1.03] tracking-[-0.02em]"
            >
              Six services,{" "}
              <span className="font-extrabold bg-gradient-to-r from-[#3D50D0] to-[#488865] bg-clip-text text-transparent">
                delivered as one.
              </span>
            </motion.h2>
          </div>
          <div className="lg:col-span-5 lg:pl-8">
            <motion.p
              style={{ color: "rgba(255, 255, 255, 0.75)" }}
              className="text-[15px] leading-[1.7] max-w-[460px] font-light"
            >
              The six capabilities most enterprises buy from three different
              partners — contact centre, AI, back-office, automation, trust &
              safety, analytics — run end-to-end by one named Telesix team,
              with one SLA, one invoice and one weekly scorecard.
            </motion.p>
          </div>
        </motion.div>

        {/* 3×2 service grid — Concentrix "Industries" glass pattern.
            Uniform white frosted-glass cards, thin white border, no jewel
            colours — just outlined white icons + title + "Explore
            Solutions →" link at the bottom-left. */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {capabilities.map((c, i) => {
            const Icon = c.icon;
            return (
              <motion.article
                key={c.num}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.65, delay: i * 0.08, ease: EASE }}
                whileHover={{ y: -4 }}
                className="group relative rounded-2xl overflow-hidden transition-all duration-500 flex flex-col min-h-[180px] hover:border-white/25"
                style={{
                  background: "rgba(255, 255, 255, 0.04)",
                  border: "1px solid rgba(255, 255, 255, 0.12)",
                  backdropFilter: "blur(14px)",
                  WebkitBackdropFilter: "blur(14px)",
                }}
              >
                <div className="relative p-6 flex-1 flex flex-col">
                  {/* Outline icon — white, no background box */}
                  <div className="text-white/90 mb-4">
                    <Icon />
                  </div>

                  <h3 className="text-white font-semibold text-[18px] leading-tight mb-auto">
                    {c.title}
                  </h3>

                  {/* Explore Solutions link — bottom-left, arrow on hover */}
                  <a
                    href="#capabilities"
                    className="mt-4 inline-flex items-center gap-1.5 text-white/90 text-[13px] font-medium group/link"
                  >
                    Explore Solutions
                    <svg
                      width="14"
                      height="14"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="transition-transform duration-300 group-hover/link:translate-x-1"
                    >
                      <path d="M5 12h14M13 5l7 7-7 7" />
                    </svg>
                  </a>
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
function Headset() { return (<svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round"><path d="M4 14v-2a8 8 0 0 1 16 0v2" /><rect x="2" y="14" width="5" height="6" rx="1.5" /><rect x="17" y="14" width="5" height="6" rx="1.5" /></svg>); }
function Spark() { return (<svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round"><path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5 18 18M6 18l2.5-2.5M15.5 8.5 18 6" /></svg>); }
function Transact() { return (<svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round"><path d="M3 7h13l-3-3" /><path d="M21 17H8l3 3" /></svg>); }
function Gears() { return (<svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="3" /><path d="M12 2v2M12 20v2M4.2 4.2l1.4 1.4M18.4 18.4l1.4 1.4M2 12h2M20 12h2M4.2 19.8l1.4-1.4M18.4 5.6l1.4-1.4" /></svg>); }
function Shield() { return (<svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2l9 4v6c0 5-3.8 9.3-9 10-5.2-.7-9-5-9-10V6l9-4z" /><path d="M9 12l2 2 4-4" /></svg>); }
function Bars() { return (<svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round"><path d="M4 20V10M10 20V4M16 20v-8M22 20h-20" /></svg>); }
