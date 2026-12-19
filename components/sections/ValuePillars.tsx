"use client";

import { motion, useAnimation } from "framer-motion";
import { useEffect, useRef } from "react";
import { useGsapReveal } from "@/lib/useGsapReveal";

const EASE = [0.22, 1, 0.36, 1] as const;

const PILLARS = [
  {
    title: "Deep sector expertise",
    hex: "#3D50D0",
    statBig: "1:1",
    statSub: "Dedicated ops lead per vertical.",
    icon: LayersIcon,
  },
  {
    title: "Process excellence",
    hex: "#C8A855",
    statBig: "ISO 9001",
    statSub: "2015 standard aligned end-to-end.",
    icon: FlowIcon,
  },
  {
    title: "Applied AI, in production",
    hex: "#6541BB",
    statBig: "48%",
    statSub: "Routine volume AI-resolved today.",
    icon: SparkIcon,
  },
  {
    title: "One accountable owner",
    hex: "#488865",
    statBig: "Weekly",
    statSub: "Scorecard to your named sponsor.",
    icon: PersonIcon,
  },
];

export default function ValuePillars() {
  const sectionRef = useRef<HTMLElement>(null);
  useGsapReveal(sectionRef);
  const h2Ref = useRef<HTMLHeadingElement>(null);
  const controls = useAnimation();

  useEffect(() => {
    let active = true;

    const run = async () => {
      try {
        while (active) {
          await controls.start("visible");
          if (!active) return;

          await new Promise((r) => setTimeout(r, 1200));
          if (!active) return;

          await controls.start("hidden");
          if (!active) return;

          await new Promise((r) => setTimeout(r, 300));
        }
      } catch {
        /* Animation cancelled */
      }
    };

    run();

    return () => {
      active = false;
      controls.stop();
    };
  }, [controls]);

  return (
    <section
      ref={sectionRef}
      className="relative pt-16 lg:pt-20 pb-12 lg:pb-16 overflow-hidden bg-transparent rounded-none"
      style={{
        borderRadius: 0,
        borderBottomLeftRadius: 0,
        borderBottomRightRadius: 0,
      }}
    >
      <div
        data-parallax
        data-parallax-speed="0.4"
        aria-hidden="true"
        className="pointer-events-none absolute left-[5%] top-[14%] h-[380px] w-[380px] rounded-full blur-[130px] z-0"
        style={{
          background:
            "radial-gradient(circle, rgba(61,80,208,0.14) 0%, transparent 70%)",
        }}
      />
      <div
        data-parallax
        data-parallax-speed="0.6"
        aria-hidden="true"
        className="pointer-events-none absolute right-[6%] bottom-[10%] h-[420px] w-[420px] rounded-full blur-[130px] z-0"
        style={{
          background:
            "radial-gradient(circle, rgba(101,65,187,0.12) 0%, transparent 70%)",
        }}
      />
      <div className="relative mx-auto max-w-[1360px] px-6 lg:px-10">

        {/* Section heading */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: EASE }}
          className="flex flex-col items-center text-center"
        >
          <motion.h2
            ref={h2Ref}
            initial="hidden"
            animate={controls}
            variants={{
              hidden: {
                transition: {
                  staggerChildren: 0.015,
                  staggerDirection: -1,
                },
              },
              visible: {
                transition: {
                  staggerChildren: 0.025,
                  delayChildren: 0.05,
                },
              },
            }}
            className="headline text-[36px] md:text-[48px] lg:text-[56px] leading-[1.05] tracking-[-0.02em] text-white max-w-[1100px]"
            style={{ fontWeight: 600 }}
          >
            {Array.from(
              "People, process, technology — orchestrated as one."
            ).map((char, i) => (
              <motion.span
                key={i}
                variants={{
                  hidden: { opacity: 0 },
                  visible: {
                    opacity: 1,
                    transition: {
                      duration: 0.15,
                      ease: EASE,
                    },
                  },
                }}
              >
                {char}
              </motion.span>
            ))}
          </motion.h2>
        </motion.div>

        {/* Unified pillar cards — matches WhyBrands / Industries /
            EverythingOneTeam pattern: flat frosted panel, outlined
            icon tile top-left, title, body (stat subtitle), and a
            bottom proof row carrying the headline stat. */}
        <div className="mt-10 lg:mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {PILLARS.map((p, i) => {
            const Icon = p.icon;

            return (
              <motion.article
                key={p.title}
                initial={{
                  opacity: 0,
                  y: 50,
                  scale: 0.93,
                  filter: "blur(10px)",
                }}
                whileInView={{
                  opacity: 1,
                  y: 0,
                  scale: 1,
                  filter: "blur(0px)",
                }}
                viewport={{ once: true, amount: 0.05 }}
                transition={{
                  duration: 0.95,
                  delay: i * 0.1,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="
                  group
                  relative
                  flex flex-col
                  h-full min-h-[300px]
                  p-7 lg:p-8
                  bg-white/[0.08]
                  backdrop-blur-[12px]
                  hover:bg-[#3D50D0]
                  transition-colors
                  duration-300
                "
              >
                {/* Bare icon (no tile container) */}
                <div className="shrink-0 mb-10 lg:mb-12 [&>svg]:w-[44px] [&>svg]:h-[44px]">
                  <Icon />
                </div>

                {/* Pillar title */}
                <h3
                  className="
                    text-white
                    font-semibold
                    text-[20px]
                    leading-[1.3]
                    mb-3
                    transition-colors duration-300
                  "
                >
                  {p.title}
                </h3>

                {/* Supporting subtitle (what the stat means) */}
                <p
                  className="
                    text-white/70
                    group-hover:text-white/95
                    text-[14px]
                    leading-[1.7]
                    font-medium
                    flex-1
                    transition-colors duration-300
                  "
                >
                  {p.statSub}
                </p>

                {/* Bottom row — headline stat + arrow */}
                <div className="mt-6 flex items-center justify-between gap-3">
                  <span
                    className="
                      text-white
                      font-extrabold
                      text-[22px] lg:text-[26px]
                      leading-none
                      tabular-nums
                      transition-colors duration-300
                    "
                    style={{
                      fontFamily:
                        "var(--font-hero), system-ui, sans-serif",
                    }}
                  >
                    {p.statBig}
                  </span>

                  <svg
                    width="17"
                    height="17"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.7"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                    className="
                      shrink-0
                      text-white
                      group-hover:translate-x-1
                      transition-all
                      duration-300
                    "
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

/* Gradient definition shared by the icons */

function GradStroke({ id }: { id: string }) {
  return (
    <defs>
      <linearGradient
        id={id}
        x1="0"
        y1="0"
        x2="1"
        y2="1"
      >
        <stop offset="0%" stopColor="#5B8DEF" />
        <stop offset="100%" stopColor="#6EC5D8" />
      </linearGradient>
    </defs>
  );
}

/* Deep sector expertise icon */

function LayersIcon() {
  return (
    <svg
      width="46"
      height="46"
      viewBox="0 0 48 48"
      fill="none"
      stroke="url(#vp-grad-layers)"
      strokeWidth="3.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <GradStroke id="vp-grad-layers" />

      <path d="M24 6 6 15l18 9 18-9-18-9z" />
      <path d="M6 33l18 9 18-9" />
      <path d="M6 24l18 9 18-9" />
    </svg>
  );
}

/* Process excellence icon */

function FlowIcon() {
  return (
    <svg
      width="46"
      height="46"
      viewBox="0 0 48 48"
      fill="none"
      stroke="url(#vp-grad-flow)"
      strokeWidth="3.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <GradStroke id="vp-grad-flow" />

      <rect
        x="6"
        y="6"
        width="12"
        height="12"
        rx="2"
      />

      <rect
        x="30"
        y="6"
        width="12"
        height="12"
        rx="2"
      />

      <rect
        x="18"
        y="30"
        width="12"
        height="12"
        rx="2"
      />

      <path d="M12 18v6h24v-6M24 24v6" />
    </svg>
  );
}

/* Applied AI icon */

function SparkIcon() {
  return (
    <svg
      width="46"
      height="46"
      viewBox="0 0 48 48"
      fill="none"
      stroke="url(#vp-grad-spark)"
      strokeWidth="3.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <GradStroke id="vp-grad-spark" />

      <path d="M24 6l3.6 10.4L38 20l-10.4 3.6L24 34l-3.6-10.4L10 20l10.4-3.6L24 6z" />

      <path d="M37 32l1.4 4 4 1.4-4 1.4-1.4 4-1.4-4-4-1.4 4-1.4 1.4-4z" />
    </svg>
  );
}

/* Accountable owner icon */

function PersonIcon() {
  return (
    <svg
      width="46"
      height="46"
      viewBox="0 0 48 48"
      fill="none"
      stroke="url(#vp-grad-person)"
      strokeWidth="3.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <GradStroke id="vp-grad-person" />

      <circle cx="24" cy="17" r="7" />

      <path d="M9 42c0-8 7-15 15-15s15 7 15 15" />
    </svg>
  );
}