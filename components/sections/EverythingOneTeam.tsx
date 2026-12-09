"use client";

import { motion, useMotionValueEvent, useScroll } from "framer-motion";
import { useRef, useState } from "react";
import { useSimTime } from "../SimTimeContext";
import WorldMapBackground from "../WorldMapBackground";

/* The six capabilities, in brand-doc order with their jewel hex codes.
   Hex values are used directly in inline styles so Tailwind's JIT can't
   drop them — each capability keeps its colour across every surface. */
const capabilities = [
  {
    num: "01",
    title: "Contact Centre & CX",
    body: "Voice, chat and email handled in your customers' time zone, every hour of the day.",
    icon: Headset,
    hex: "#3D50D0", // Sapphire
    shadow: "rgba(61,80,208,0.55)",
  },
  {
    num: "02",
    title: "Artificial Intelligence",
    body: "AI agents resolve routine tickets and brief your experts on the rest, in seconds.",
    icon: Spark,
    hex: "#6541BB", // Amethyst
    shadow: "rgba(101,65,187,0.55)",
  },
  {
    num: "03",
    title: "Transaction Processing",
    body: "High-volume orders, claims and records processed accurately at month-end scale.",
    icon: Transact,
    hex: "#9C2A4C", // Ruby
    shadow: "rgba(156,42,76,0.55)",
  },
  {
    num: "04",
    title: "Digital Transformation & Automation",
    body: "Manual workflows replaced with audited automations, from intake through reporting.",
    icon: Gears,
    hex: "#C8A855", // Royal Gold
    shadow: "rgba(200,168,85,0.55)",
  },
  {
    num: "05",
    title: "Trust, Safety & Compliance",
    body: "Policy enforcement, moderation and audit trails designed in from day one.",
    icon: Shield,
    hex: "#488865", // Emerald
    shadow: "rgba(72,136,101,0.55)",
  },
  {
    num: "06",
    title: "Analytics & Intelligence",
    body: "Every conversation measured; weekly reports flag what to fix next.",
    icon: Bars,
    hex: "#437A8F", // Teal Stone
    shadow: "rgba(67,122,143,0.55)",
  },
];

export default function EverythingOneTeam() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const [p, setP] = useState(0);
  useMotionValueEvent(scrollYProgress, "change", (v) => setP(v));

  const now = useSimTime();
  const nyHour12 = ((now.getHours() + 11) % 12) + 1;
  const nyMm = now.getMinutes().toString().padStart(2, "0");
  const nyAmPm = now.getHours() >= 12 ? "PM" : "AM";

  return (
    <section
      ref={ref}
      className="relative bg-brand-ivory"
      style={{ height: "500vh" }}
    >
      <div
        className="w-full flex items-center overflow-hidden bg-brand-ivory"
        style={{ position: "sticky", top: 0, height: "100vh" }}
      >
        <WorldMapBackground className="absolute inset-0 w-full h-full" dotFill="#181B3C" dotOpacity={0.045} />
        <div className="relative mx-auto max-w-[1280px] px-6 lg:px-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start w-full">
          <div className="lg:col-span-5 lg:pt-16">
            <div className="text-eyebrow mb-3">New York · {nyHour12}:{nyMm} {nyAmPm}</div>
            <h2 className="headline text-[40px] md:text-[56px] text-brand-ink font-normal leading-[1.05]">
              Six capabilities.<br />
              <span className="text-brand-gold">One global partner.</span>
            </h2>
            <p className="mt-8 max-w-sm text-brand-ink/65 text-sm leading-[1.6]">
              From contact centre to analytics, run as one connected partnership with one point of contact and one standard of quality.
            </p>
          </div>

          <div
            className="lg:col-span-7 grid grid-cols-3 gap-5 lg:pt-28"
            style={{ perspective: "1200px" }}
          >
            {capabilities.map((c, i) => {
              const Icon = c.icon;
              const start = 0.05 + i * 0.13;
              const t = Math.min(1, Math.max(0, (p - start) / 0.14));
              const rotY = (1 - t) * -95;
              return (
                <motion.div
                  key={c.num}
                  style={{
                    opacity: t,
                    transform: `rotateY(${rotY}deg)`,
                    transformOrigin: "right center",
                    transformStyle: "preserve-3d",
                    backfaceVisibility: "hidden",
                  }}
                  className="relative rounded-2xl bg-white border border-brand-ink/5 p-7 min-h-[230px] flex flex-col shadow-[0_10px_30px_-20px_rgba(24,27,60,0.3)]"
                >
                  <div className="flex items-start justify-between">
                    <div
                      className="h-10 w-10 rounded-xl text-white flex items-center justify-center"
                      style={{ backgroundColor: c.hex, boxShadow: `0 6px 16px -6px ${c.shadow}` }}
                    >
                      <Icon />
                    </div>
                    <div className="text-[10px] tracking-[0.18em] text-brand-ink/40 font-label">{c.num}</div>
                  </div>
                  <div className="mt-auto pt-10">
                    <h3 className="text-brand-ink font-semibold text-[15px] leading-tight">{c.title}</h3>
                    <p className="mt-2 text-brand-ink/60 text-[12px] leading-[1.6]">{c.body}</p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

function Headset() { return (<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M4 14v-2a8 8 0 0 1 16 0v2" /><rect x="2" y="14" width="5" height="6" rx="1.5" /><rect x="17" y="14" width="5" height="6" rx="1.5" /></svg>); }
function Spark() { return (<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5 18 18M6 18l2.5-2.5M15.5 8.5 18 6" /></svg>); }
function Transact() { return (<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M3 7h13l-3-3" /><path d="M21 17H8l3 3" /></svg>); }
function Gears() { return (<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="3" /><path d="M12 2v2M12 20v2M4.2 4.2l1.4 1.4M18.4 18.4l1.4 1.4M2 12h2M20 12h2M4.2 19.8l1.4-1.4M18.4 5.6l1.4-1.4" /></svg>); }
function Shield() { return (<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 2l9 4v6c0 5-3.8 9.3-9 10-5.2-.7-9-5-9-10V6l9-4z" /><path d="M9 12l2 2 4-4" /></svg>); }
function Bars() { return (<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M4 20V10M10 20V4M16 20v-8M22 20h-20" /></svg>); }
