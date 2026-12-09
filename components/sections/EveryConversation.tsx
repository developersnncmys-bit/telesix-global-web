"use client";

import { AnimatePresence, motion, useScroll, useTransform, useMotionValueEvent } from "framer-motion";
import { useRef, useState } from "react";
import { useSimTime } from "../SimTimeContext";

type TabId = "feed" | "score" | "coach" | "trends";

const TABS: { id: TabId; label: string }[] = [
  { id: "feed",   label: "Live feed" },
  { id: "score",  label: "Scorecard" },
  { id: "coach",  label: "Coaching" },
  { id: "trends", label: "Trends" },
];

/* Brand palette tokens used inside this section (Analytics & Intelligence).
   Teal Stone = this capability's jewel colour; Royal Gold = the core accent. */
const TEAL = "#437A8F";
const GOLD = "#C8A855";

/* ---------- Panel: Live feed ---------- */
function PanelFeed({ clock }: { clock: string }) {
  const rows = [
    { kind: "CHAT",  num: "4810", time: "3:48", score: 96, tag: "Resolved" },
    { kind: "VOICE", num: "4817", time: "3:49", score: 92, tag: "Coached" },
    { kind: "EMAIL", num: "4824", time: "3:50", score: 98, tag: "Resolved" },
    { kind: "CHAT",  num: "4831", time: "3:51", score: 94, tag: "Resolved" },
  ];
  return (
    <div>
      <div className="flex">
        {[
          { label: "Scored today",  value: "4,218", hint: "+312 this hr" },
          { label: "Average score", value: "94",    hint: "+2 vs last wk" },
          { label: "Coaches sent",  value: "36",    hint: "Auto-routed" },
        ].map((k) => (
          <div key={k.label} className="flex-1 px-5 py-4 border-r border-white/5 last:border-r-0">
            <div className="text-[10px] tracking-[0.2em] text-brand-ivory/40 uppercase">{k.label}</div>
            <div className="mt-2 text-brand-ivory text-[26px] font-semibold tabular-nums leading-none">{k.value}</div>
            <div className="mt-1 text-[11px]" style={{ color: TEAL }}>{k.hint}</div>
          </div>
        ))}
      </div>
      <div className="border-t border-white/5">
        {rows.map((r, i) => (
          <div key={i} className="flex items-center gap-4 px-5 py-4 border-b border-white/5 last:border-b-0">
            <div className="flex items-center gap-2 w-[88px] shrink-0">
              <span className="inline-block h-2 w-2 rounded-full bg-brand-sand/60" />
              <span className="text-[11px] tracking-[0.18em] font-medium text-brand-ivory/75">{r.kind}</span>
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-baseline gap-3">
                <span className="text-brand-ivory text-[13px] font-medium tabular-nums">#{r.num}</span>
                <span className="text-brand-ivory/35 text-[11px] tabular-nums">{r.time} AM</span>
              </div>
              <div className="mt-2 h-[3px] w-full rounded-full bg-white/[0.06] overflow-hidden">
                <div
                  className="h-full w-full origin-left rounded-full"
                  style={{ background: `linear-gradient(to right, ${TEAL}, ${GOLD})` }}
                />
              </div>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <span className="text-brand-ivory/45 text-[11px] hidden sm:inline">{r.tag}</span>
              <span
                className="rounded-md text-[11px] font-semibold px-2 py-[2px] tabular-nums ring-1"
                style={{ color: TEAL, background: `${TEAL}22`, borderColor: `${TEAL}55` }}
              >
                {r.score}
              </span>
            </div>
          </div>
        ))}
      </div>
      <div className="px-5 py-3 border-t border-white/5 flex items-center justify-between text-[11px] text-brand-ivory/40">
        <span>Sampling 100% of conversations · last 60 min</span>
        <span style={{ color: TEAL }}>All systems nominal · {clock}</span>
      </div>
    </div>
  );
}

/* ---------- Panel: Scorecard (dial) ---------- */
function PanelScore() {
  const R = 68, C = 2 * Math.PI * R, val = 94;
  const offset = C - (C * val) / 100;
  const subs = [
    { label: "Empathy",    value: 98 },
    { label: "Compliance", value: 96 },
    { label: "Resolution", value: 89 },
    { label: "Tone",       value: 95 },
  ];
  return (
    <div className="px-6 py-8 flex items-center gap-8">
      <div className="relative h-[180px] w-[180px] shrink-0">
        <svg viewBox="0 0 160 160" className="h-full w-full -rotate-90">
          <circle cx="80" cy="80" r={R} stroke="rgba(255,255,255,0.08)" strokeWidth="7" fill="none" />
          <motion.circle
            cx="80" cy="80" r={R}
            stroke="url(#gradDial2)"
            strokeWidth="7"
            strokeLinecap="round"
            fill="none"
            strokeDasharray={C}
            initial={{ strokeDashoffset: C }}
            animate={{ strokeDashoffset: offset }}
            transition={{ duration: 1.4, ease: [0.2, 0.8, 0.2, 1] }}
          />
          <defs>
            <linearGradient id="gradDial2" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor={TEAL} />
              <stop offset="100%" stopColor={GOLD} />
            </linearGradient>
          </defs>
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <div className="text-brand-ivory text-[48px] font-bold leading-none tabular-nums">{val}</div>
          <div className="mt-1 text-[10px] tracking-[0.25em] uppercase" style={{ color: GOLD }}>Quality</div>
        </div>
      </div>
      <div className="flex-1">
        <div className="text-[10px] tracking-[0.25em] text-brand-ivory/40 uppercase mb-3">Live breakdown</div>
        <div className="space-y-3">
          {subs.map((s) => (
            <div key={s.label}>
              <div className="flex items-baseline justify-between mb-1">
                <span className="text-brand-ivory/70 text-[13px]">{s.label}</span>
                <span className="text-[13px] font-semibold tabular-nums" style={{ color: TEAL }}>{s.value}</span>
              </div>
              <div className="h-[3px] w-full rounded-full bg-white/[0.06] overflow-hidden">
                <motion.div
                  className="h-full rounded-full"
                  style={{ background: `linear-gradient(to right, ${TEAL}, ${GOLD})` }}
                  initial={{ width: 0 }}
                  animate={{ width: `${s.value}%` }}
                  transition={{ duration: 1.1, ease: [0.2, 0.8, 0.2, 1] }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ---------- Panel: Coaching notes ---------- */
function PanelCoach() {
  const notes = [
    { who: "Reva",  role: "QA Supervisor", when: "4:12 AM", text: "Strong empathy opener. Summarise action items before closing — lifts CSAT ~6 pts on billing calls." },
    { who: "Aarav", role: "Team Lead",     when: "3:58 AM", text: "Great compliance disclosure. Consider pausing after the resolution offer to let the customer confirm." },
    { who: "Priya", role: "QA Analyst",    when: "3:41 AM", text: "Nice recovery after escalation. Add a one-sentence recap at the end — handoff reads cleaner." },
  ];
  return (
    <div className="px-5 py-5 space-y-3">
      {notes.map((n, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: i * 0.1, ease: [0.2, 0.8, 0.2, 1] }}
          className="rounded-xl border border-white/10 bg-white/[0.03] p-4"
        >
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-2">
              <span
                className="h-6 w-6 rounded-full text-[10px] font-semibold text-brand-espresso flex items-center justify-center"
                style={{ background: `linear-gradient(135deg, ${GOLD}, ${TEAL})` }}
              >
                {n.who[0]}
              </span>
              <span className="text-brand-ivory text-[12.5px] font-medium">{n.who}</span>
              <span className="text-brand-ivory/35 text-[11px]">· {n.role}</span>
            </div>
            <span className="text-[10px] text-brand-ivory/35 tabular-nums">{n.when}</span>
          </div>
          <p className="text-brand-ivory/75 text-[12.5px] leading-[1.55]">{n.text}</p>
        </motion.div>
      ))}
    </div>
  );
}

/* ---------- Panel: Trends (sparkline + bars) ---------- */
function PanelTrends() {
  const days = [88, 90, 89, 92, 91, 93, 94, 93, 95, 94, 96, 94];
  const max = Math.max(...days), min = Math.min(...days);
  const W = 520, H = 90;
  const pts = days.map((v, i) => {
    const x = (i / (days.length - 1)) * W;
    const y = H - ((v - min) / (max - min || 1)) * (H - 20) - 10;
    return `${x},${y}`;
  });
  const bars = [
    { label: "Empathy opener",  value: 92 },
    { label: "Compliance call", value: 96 },
    { label: "Action recap",    value: 71 },
    { label: "Tone balance",    value: 88 },
  ];
  return (
    <div className="px-5 py-4">
      <div className="flex items-center justify-between mb-2">
        <div className="text-[10px] tracking-[0.25em] text-brand-ivory/40 uppercase">Weekly quality score</div>
        <div className="text-[11px] tabular-nums" style={{ color: TEAL }}>+6.0 pts · 90d</div>
      </div>
      <div className="rounded-xl border border-white/5 bg-white/[0.02] p-2">
        <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-[90px]">
          <defs>
            <linearGradient id="trGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={TEAL} stopOpacity="0.5" />
              <stop offset="100%" stopColor={TEAL} stopOpacity="0" />
            </linearGradient>
          </defs>
          <motion.polyline
            points={pts.join(" ")}
            fill="none" stroke={TEAL} strokeWidth="2"
            initial={{ pathLength: 0 } as never}
            animate={{ pathLength: 1 } as never}
            transition={{ duration: 1.2, ease: "easeOut" }}
          />
          <polygon points={`0,${H} ${pts.join(" ")} ${W},${H}`} fill="url(#trGrad)" />
        </svg>
      </div>

      <div className="mt-3">
        <div className="text-[10px] tracking-[0.25em] text-brand-ivory/40 uppercase mb-2">Top focus areas</div>
        <div className="space-y-2">
          {bars.map((b, i) => (
            <div key={b.label}>
              <div className="flex items-baseline justify-between mb-[2px]">
                <span className="text-brand-ivory/70 text-[12.5px]">{b.label}</span>
                <span className="text-brand-ivory/60 text-[11.5px] tabular-nums">{b.value}</span>
              </div>
              <div className="h-[3px] rounded-full bg-white/[0.06] overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${b.value}%` }}
                  transition={{ duration: 0.9, delay: i * 0.08, ease: [0.2, 0.8, 0.2, 1] }}
                  className="h-full rounded-full"
                  style={{ background: `linear-gradient(to right, ${TEAL}, ${GOLD})` }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function EveryConversation() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });

  const [active, setActive] = useState<TabId>("feed");

  const now = useSimTime();
  const nyHour12 = ((now.getHours() + 11) % 12) + 1;
  const nyMm = now.getMinutes().toString().padStart(2, "0");
  const nyAmPm = now.getHours() >= 12 ? "PM" : "AM";
  const clock = `${nyHour12}:${nyMm} ${nyAmPm}`;

  const pulse = useTransform(scrollYProgress, [0, 0.25, 0.5, 0.75, 1], [0.35, 1, 0.35, 1, 0.35]);

  // Scroll-driven tab reveal — each of the four dashboard panels gets
  // one quarter of the section's scroll range so the user naturally
  // cycles through Live feed → Scorecard → Coaching → Trends as they
  // scroll. Clicking a pill still works for exploration but scroll will
  // re-set as the user keeps scrolling. Time + clock logic is untouched.
  useMotionValueEvent(scrollYProgress, "change", (p) => {
    if      (p < 0.25) setActive("feed");
    else if (p < 0.50) setActive("score");
    else if (p < 0.75) setActive("coach");
    else                setActive("trends");
  });

  return (
    <section ref={ref} className="relative" style={{ height: "380vh", background: "#000000" }}>
      <div className="sticky top-0 h-screen w-full overflow-hidden">
        {/* Section-level atmospheric glows — sapphire top-left, amethyst
            bottom-right, matching Section 2 (IntelligenceAndPeople). */}
        <div
          aria-hidden
          className="pointer-events-none absolute -top-60 -left-60 rounded-full"
          style={{
            width: 900,
            height: 900,
            background:
              "radial-gradient(circle, rgba(61, 80, 208, 0.28) 0%, rgba(61, 80, 208, 0.08) 40%, transparent 70%)",
            filter: "blur(40px)",
          }}
        />
        <div
          aria-hidden
          className="pointer-events-none absolute -bottom-72 -right-60 rounded-full"
          style={{
            width: 900,
            height: 900,
            background:
              "radial-gradient(circle, rgba(101, 65, 187, 0.22) 0%, rgba(101, 65, 187, 0.06) 40%, transparent 70%)",
            filter: "blur(40px)",
          }}
        />

        {/* Centered content stack */}
        <div className="relative h-full w-full flex flex-col items-center pt-12 px-6 lg:px-10">
          {/* Headline — centered, extra bold */}
          <h2
            className="headline text-[36px] md:text-[56px] leading-[1.05] text-center max-w-[1000px] text-brand-ivory"
            style={{ fontWeight: 800 }}
          >
            Every conversation
            <br />
            <span className="font-light" style={{ color: TEAL }}>is checked.</span>
          </h2>

          {/* Body copy — centered */}
          <p className="mt-5 max-w-[620px] text-center text-brand-ivory/65 text-[14px] md:text-[15px] leading-relaxed">
            Conversation scoring, performance tracking and coaching — every week, not once a quarter.
          </p>

          {/* Pill tabs — centered, proper frosted-glass container matching
              Section 2's IntelligenceAndPeople segmented control. */}
          <div
            className="mt-5 relative z-20 inline-flex items-center gap-1 rounded-full p-1.5"
            style={{
              background: "rgba(255, 255, 255, 0.06)",
              border: "1px solid rgba(255, 255, 255, 0.14)",
              backdropFilter: "blur(14px)",
              WebkitBackdropFilter: "blur(14px)",
              boxShadow: "inset 0 1px 0 rgba(255, 255, 255, 0.08)",
            }}
          >
            {TABS.map((t) => {
              const isActive = active === t.id;
              return (
                <button
                  key={t.id}
                  onClick={() => setActive(t.id)}
                  className="relative rounded-full px-5 py-2 text-[13px] font-medium transition-colors"
                >
                  {isActive && (
                    <motion.span
                      layoutId="pill-active"
                      transition={{ type: "spring", stiffness: 420, damping: 36 }}
                      className="absolute inset-0 rounded-full bg-brand-ivory shadow-[0_10px_24px_-8px_rgba(0,0,0,0.7),inset_0_1px_0_rgba(255,255,255,0.8)]"
                    />
                  )}
                  <span className={`relative ${isActive ? "text-brand-espresso" : "text-brand-ivory/65 hover:text-brand-ivory"}`}>
                    {t.label}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Dashboard panel — centered below pills. 3D treatment: brighter
              top rim + bottom rim shadow suggest depth, outer teal glow on
              the border reads as ambient light, deep drop shadow lifts it
              off the section background. */}
          <div
            className="relative z-10 mt-4 w-full max-w-[880px] rounded-2xl overflow-hidden"
            style={{
              background:
                "linear-gradient(145deg, rgba(255, 255, 255, 0.09) 0%, rgba(255, 255, 255, 0.03) 50%, rgba(255, 255, 255, 0.01) 100%)",
              border: "1px solid rgba(255, 255, 255, 0.14)",
              backdropFilter: "blur(24px)",
              WebkitBackdropFilter: "blur(24px)",
              boxShadow: [
                "0 40px 100px -20px rgba(0, 0, 0, 0.9)",            // deep ground shadow for lift
                "0 20px 40px -12px rgba(0, 0, 0, 0.6)",              // mid shadow
                `0 0 50px ${TEAL}33`,                                 // soft teal glow aura
                "inset 0 1px 0 rgba(255, 255, 255, 0.18)",           // top rim specular highlight
                "inset 0 -1px 0 rgba(0, 0, 0, 0.5)",                 // bottom rim shadow
                "inset 1px 0 0 rgba(255, 255, 255, 0.06)",           // left edge subtle highlight
                "inset -1px 0 0 rgba(0, 0, 0, 0.3)",                 // right edge subtle shadow
              ].join(", "),
            }}
          >
            {/* Panel header */}
            <div className="flex items-center justify-between px-5 py-3 border-b border-white/5">
              <div className="flex items-center gap-3">
                <motion.span
                  style={{ opacity: pulse, background: TEAL, boxShadow: `0 0 10px ${TEAL}` }}
                  className="inline-block h-[7px] w-[7px] rounded-full"
                />
                <span className="text-[11px] tracking-[0.2em] text-brand-ivory/60 uppercase">
                  Telesix QA · Live
                </span>
              </div>
              <span className="text-[11px] text-brand-ivory/35 tabular-nums">
                {clock} · NYC
              </span>
            </div>

            {/* Swappable content */}
            <div className="min-h-[320px]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={active}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.35, ease: [0.2, 0.8, 0.2, 1] }}
                >
                  {active === "feed"   && <PanelFeed clock={clock} />}
                  {active === "score"  && <PanelScore />}
                  {active === "coach"  && <PanelCoach />}
                  {active === "trends" && <PanelTrends />}
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
