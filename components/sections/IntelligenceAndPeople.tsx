"use client";

import { AnimatePresence, motion, useScroll, useMotionValueEvent, useTransform } from "framer-motion";
import { useRef, useState } from "react";

/* Section 2 — "Intelligence handles the routine. People handle what matters."
 *
 * Cisco-style centered layout: section background carries a subtle sapphire +
 * amethyst atmospheric glow. Headline + segmented pills + body copy all
 * centered at the top of the section. The iPhone mockup sits below with
 * chat messages revealing one-by-one on scroll. No card wrapper — content
 * sits directly on the glow-tinted dark background. */

type PhaseKey = "ai" | "handoff" | "human";

const phases: Array<{
  key: PhaseKey;
  index: string;
  title: string;
  body: string;
}> = [
  {
    key: "ai",
    index: "01",
    title: "AI intelligence",
    body: "Telesix AI understands intent, verifies information, and resolves straightforward issues in your brand's voice — in under three seconds.",
  },
  {
    key: "handoff",
    index: "02",
    title: "Context-rich handoff",
    body: "When a case doesn't have a clean answer, the AI hands off — with the full thread — to a trained specialist. No lost context, no customer repeats.",
  },
  {
    key: "human",
    index: "03",
    title: "Human expertise",
    body: "A senior specialist in Bengaluru reviews the context, makes the judgement call, and closes the loop — in the same chat thread.",
  },
];

const messages: Array<{
  from: "user" | "ai" | "human";
  text: string;
  time: string;
  revealAt: number;
}> = [
  { from: "user",  text: "My payment went through twice. Can one of them be refunded?", time: "10:24 AM", revealAt: 0.08 },
  { from: "ai",    text: "I can see both charges on your order. Let me check the refund policy.", time: "10:24 AM", revealAt: 0.22 },
  { from: "ai",    text: "The payments are in different currencies. I'm connecting you with a specialist to resolve this.", time: "10:25 AM", revealAt: 0.42 },
  { from: "human", text: "I've reviewed both transactions and reversed the duplicate charge. Your refund is confirmed.", time: "10:27 AM", revealAt: 0.72 },
];

export default function IntelligenceAndPeople() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });

  const [phase, setPhase] = useState<PhaseKey>("ai");
  const [visibleMsgs, setVisibleMsgs] = useState(0);

  useMotionValueEvent(scrollYProgress, "change", (p) => {
    if      (p < 0.38) setPhase("ai");
    else if (p < 0.65) setPhase("handoff");
    else                setPhase("human");

    setVisibleMsgs(messages.filter((m) => p >= m.revealAt).length);
  });

  // Everything visible from scroll 0 (no fade-in). The stack starts
  // SHIFTED DOWN (+120px from centre) so it sits in the lower portion of
  // the viewport — this keeps the headline out of the Hero slide-over zone
  // during the first ~15% of scroll. As user scrolls further, the stack
  // drifts UP to -140 (headline eventually at the top of viewport). Clock
  // timing (data-tstart/data-tend) + phase thresholds (0.38, 0.65) are
  // untouched since they live on scroll-progress fractions.
  const stackY = useTransform(scrollYProgress, [0, 0.95], [120, -140]);
  // Phone starts slanted and straightens as the user scrolls.
  const phoneRotate = useTransform(scrollYProgress, [0, 0.45], [6, 0]);

  return (
    <section
      ref={ref}
      className="relative"
      style={{
        height: "420vh",
        // Espresso → near-black body gradient so the section blends with
        // Hero above and EveryConversation below — no visible seam.
        background:
          "linear-gradient(180deg, #0B0706 0%, #050302 40%, #000000 100%)",
      }}
    >
      <div className="sticky top-0 h-screen w-full overflow-hidden">
        {/* Section-level atmospheric glows — sapphire top-left, amethyst
            bottom-right, both soft and blurred to feel like ambient light
            rather than a flat background wash. */}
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

        {/* Centered content stack. justify-center + minimal padding so the
            full stack vertically centres in the sticky viewport — phone
            bottom stays inside the clip region on shorter viewports too.
            Wrapped in a motion.div that fades in only once the Hero
            slide-over is complete, so the headline isn't cut by Hero's
            globe during the transition. */}
        {/* Centered content stack. Entire stack parallaxes UP (−140px) as
            user scrolls through the section, so everything is normally
            visible from the start and the phone moves up/into focus as the
            narrative progresses. */}
        <motion.div
          style={{ y: stackY }}
          className="relative h-full w-full flex flex-col items-center justify-center py-6 px-6 lg:px-10"
        >
          {/* Headline */}
          <h2
            className="headline text-[36px] md:text-[56px] leading-[1.05] text-center max-w-[1000px]"
            style={{ color: "#FFFFFF", fontWeight: 700 }}
          >
            Intelligence handles the routine.
            <br />
            <span style={{ color: "#C8A855" }} className="font-light">
              People handle what matters.
            </span>
          </h2>

          {/* Segmented pill control — centered */}
          <div
            className="mt-5 inline-flex items-center rounded-full p-1 gap-1"
            style={{
              background: "rgba(255, 255, 255, 0.06)",
              border: "1px solid rgba(255, 255, 255, 0.14)",
              backdropFilter: "blur(10px)",
              WebkitBackdropFilter: "blur(10px)",
            }}
          >
            {phases.map((p) => {
              const isActive = phase === p.key;
              return (
                <div
                  key={p.key}
                  className="rounded-full px-5 py-2.5 text-[13px] md:text-[14px] font-medium transition-all duration-500"
                  style={{
                    background: isActive ? "#FFFFFF" : "transparent",
                    color: isActive ? "#0B0706" : "rgba(255, 255, 255, 0.7)",
                  }}
                >
                  {p.title}
                </div>
              );
            })}
          </div>

          {/* Body copy — centered, swaps per phase */}
          <div className="mt-4 min-h-[56px] max-w-[640px] text-center">
            <AnimatePresence mode="wait">
              <motion.p
                key={phase}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.3 }}
                className="text-[13px] md:text-[14px] leading-relaxed"
                style={{ color: "rgba(255, 255, 255, 0.7)" }}
              >
                {phases.find((pp) => pp.key === phase)?.body}
              </motion.p>
            </AnimatePresence>
          </div>

          {/* Phone mockup — tilts upright as scroll progresses */}
          <motion.div
            style={{
              rotate: phoneRotate,
              width: 260,
              transformOrigin: "50% 60%",
            }}
            className="relative mt-5"
          >
            {/* Soft sapphire aura behind the phone */}
            <div
              aria-hidden
              className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full"
              style={{
                width: 380,
                height: 560,
                background:
                  "radial-gradient(ellipse at center, rgba(61, 80, 208, 0.35) 0%, rgba(61, 80, 208, 0.1) 40%, transparent 70%)",
                filter: "blur(28px)",
              }}
            />

            {/* 3D metallic phone body */}
            <div
              className="relative mx-auto rounded-[38px] overflow-hidden"
              style={{
                width: 260,
                height: 500,
                background:
                  "linear-gradient(145deg, #2a2a2e 0%, #141418 20%, #0a0a0d 50%, #141418 80%, #2a2a2e 100%)",
                border: "1px solid rgba(255, 255, 255, 0.22)",
                boxShadow: [
                  "0 60px 120px -24px rgba(0, 0, 0, 0.95)",
                  "0 24px 48px -12px rgba(0, 0, 0, 0.7)",
                  "0 0 60px rgba(61, 80, 208, 0.3)",
                  "inset 0 2px 1px rgba(255, 255, 255, 0.25)",
                  "inset 0 -2px 1px rgba(0, 0, 0, 0.6)",
                  "inset 2px 0 1px rgba(255, 255, 255, 0.08)",
                  "inset -2px 0 1px rgba(0, 0, 0, 0.4)",
                ].join(", "),
              }}
            >
              {/* Side buttons */}
              <div aria-hidden className="absolute rounded-l-sm" style={{ left: -2, top: 90, width: 3, height: 32, background: "#1a1a1e", border: "1px solid rgba(255,255,255,0.15)" }} />
              <div aria-hidden className="absolute rounded-l-sm" style={{ left: -2, top: 135, width: 3, height: 50, background: "#1a1a1e", border: "1px solid rgba(255,255,255,0.15)" }} />
              <div aria-hidden className="absolute rounded-r-sm" style={{ right: -2, top: 110, width: 3, height: 64, background: "#1a1a1e", border: "1px solid rgba(255,255,255,0.15)" }} />

              {/* Inner screen */}
              <div
                className="absolute rounded-[36px] overflow-hidden flex flex-col"
                style={{ inset: 5, background: "#000000" }}
              >
                {/* Status bar */}
                <div className="relative flex items-center justify-between px-6 pt-3 pb-2 h-[34px]">
                  <div className="text-white text-[12px] font-semibold tabular-nums z-10">10:27</div>
                  <div className="absolute left-1/2 top-2 -translate-x-1/2 rounded-full flex items-center justify-end pr-2" style={{ width: 110, height: 28, background: "#000" }}>
                    <div className="h-2 w-2 rounded-full" style={{ background: "#1a1a1a", border: "1px solid rgba(255,255,255,0.15)" }} />
                  </div>
                  <div className="flex items-center gap-1 text-white z-10">
                    <svg width="16" height="10" viewBox="0 0 16 10" fill="currentColor"><rect x="0" y="6" width="2.5" height="4" rx="0.5"/><rect x="3.5" y="4" width="2.5" height="6" rx="0.5"/><rect x="7" y="2" width="2.5" height="8" rx="0.5"/><rect x="10.5" y="0" width="2.5" height="10" rx="0.5"/></svg>
                    <svg width="14" height="10" viewBox="0 0 14 10" fill="currentColor"><path d="M7 2a7 7 0 0 1 5 2L7 9 2 4a7 7 0 0 1 5-2z"/></svg>
                    <svg width="22" height="10" viewBox="0 0 22 10" fill="none"><rect x="0.5" y="0.5" width="18" height="9" rx="2" stroke="currentColor" opacity="0.5"/><rect x="2" y="2" width="15" height="6" rx="1" fill="currentColor"/><rect x="19.5" y="3.5" width="1.5" height="3" rx="0.5" fill="currentColor" opacity="0.5"/></svg>
                  </div>
                </div>

                {/* Chat header */}
                <div className="flex items-center gap-2.5 px-4 pb-3 pt-1" style={{ borderBottom: "1px solid rgba(255, 255, 255, 0.06)" }}>
                  <span className="text-white/60 text-[16px]">‹</span>
                  <motion.div
                    animate={{ background: phase === "human" ? "#9C2A4C" : "#3D50D0" }}
                    transition={{ duration: 0.6 }}
                    className="h-9 w-9 rounded-full flex items-center justify-center text-white text-[13px] font-semibold flex-shrink-0"
                  >
                    {phase === "human" ? "AK" : "✦"}
                  </motion.div>
                  <div className="flex-1 min-w-0">
                    <div className="text-white text-[13px] font-semibold truncate">
                      {phase === "human" ? "Arjun · Specialist" : "Telesix Support"}
                    </div>
                    <div className="text-[10px] text-emerald-400 flex items-center gap-1">
                      <span className="h-1 w-1 rounded-full bg-emerald-400" />
                      Online
                    </div>
                  </div>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-white/60"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
                  <span className="text-white/60 text-[14px] leading-none">⋯</span>
                </div>

                {/* Chat stream — flows top-down normally; once the specialist
                    (human) joins, switch to justify-end so the specialist's
                    message is always visible at the bottom and the earlier
                    AI messages slide up out of view. */}
                <div
                  className={`flex-1 overflow-hidden px-3 pt-3 flex flex-col space-y-3 ${
                    phase === "human" ? "justify-end" : ""
                  }`}
                >
                  {/* Today separator — sits right under the chat header */}
                  <div className="flex justify-center">
                    <div className="rounded-full px-3 py-1 text-[10px] text-white/55" style={{ background: "rgba(255, 255, 255, 0.06)" }}>
                      Today
                    </div>
                  </div>
                  <AnimatePresence initial={false}>
                    {messages.slice(0, visibleMsgs).map((m, i) => {
                      const isUser = m.from === "user";
                      const isHuman = m.from === "human";
                      return (
                        <motion.div
                          key={i}
                          initial={{ opacity: 0, y: 6 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0 }}
                          transition={{ duration: 0.3 }}
                          className={`flex items-end gap-1.5 ${isUser ? "justify-end" : "justify-start"}`}
                        >
                          {!isUser && (
                            <div
                              className="h-7 w-7 rounded-full flex items-center justify-center text-white text-[11px] font-semibold flex-shrink-0"
                              style={{ background: isHuman ? "#9C2A4C" : "#3D50D0" }}
                            >
                              {isHuman ? "AK" : "✦"}
                            </div>
                          )}
                          <div className={`max-w-[75%] ${isUser ? "" : "flex-1"}`}>
                            {isHuman && (
                              <div className="text-[10px] text-white/70 mb-1">
                                <span className="font-semibold text-white">Arjun</span> · Specialist
                              </div>
                            )}
                            <div
                              className={`rounded-2xl px-3 py-2 text-[11px] text-white leading-snug ${isUser ? "rounded-br-md" : "rounded-bl-md"}`}
                              style={{ background: "rgba(255, 255, 255, 0.08)" }}
                            >
                              {m.text}
                              <div className="text-[9px] text-white/40 mt-1 text-right">
                                {m.time}
                              </div>
                            </div>
                          </div>
                          {isUser && (
                            <div className="h-7 w-7 rounded-full flex items-center justify-center flex-shrink-0" style={{ background: "rgba(255, 255, 255, 0.2)" }}>
                              <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor" className="text-white/80"><path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/></svg>
                            </div>
                          )}
                        </motion.div>
                      );
                    })}
                  </AnimatePresence>
                </div>

                {/* Input bar */}
                <div className="px-3 pt-2 pb-3" style={{ borderTop: "1px solid rgba(255, 255, 255, 0.06)" }}>
                  <div className="flex items-center gap-2">
                    <div className="h-8 w-8 rounded-full flex items-center justify-center text-white/70 text-[16px] flex-shrink-0" style={{ background: "rgba(255, 255, 255, 0.08)" }}>+</div>
                    <div className="flex-1 rounded-full px-4 py-2 text-[11px] text-white/40" style={{ background: "rgba(255, 255, 255, 0.08)" }}>Type a message...</div>
                    <div className="h-8 w-8 rounded-full flex items-center justify-center text-white flex-shrink-0" style={{ background: "#3D50D0" }}>→</div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
