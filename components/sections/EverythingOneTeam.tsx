"use client";

import { useRef } from "react";
import { Reveal, RevealGroup, RevealItem } from "@/components/Reveal";
import { useGsapReveal } from "@/lib/useGsapReveal";

const capabilities = [
  {
    num: "01",
    title: "Contact Centre & CX",
    body: "Seamless customer experiences across voice, chat, email and social channels.",
    icon: Headset,
  },
  {
    num: "02",
    title: "Artificial Intelligence",
    body: "Intelligent AI solutions working alongside human teams to improve enterprise operations.",
    icon: Spark,
  },
  {
    num: "03",
    title: "Transaction Processing",
    body: "High-volume transactions processed with accuracy, speed and accountability.",
    icon: Transact,
  },
  {
    num: "04",
    title: "Digital Transformation & Automation",
    body: "Transform manual processes into connected, intelligent and efficient workflows.",
    icon: Gears,
  },
  {
    num: "05",
    title: "Trust, Safety & Compliance",
    body: "Protect your business with built-in governance, compliance and trusted operations.",
    icon: Shield,
  },
  {
    num: "06",
    title: "Analytics & Intelligence",
    body: "Turn enterprise data into actionable insights and measurable business outcomes.",
    icon: Bars,
  },
];

type Capability = (typeof capabilities)[number];

/* Service card */

function ServiceCard({
  capability,
}: {
  capability: Capability;
}) {
  const Icon = capability.icon;

  return (
    <article
      className="
        group relative
        w-full min-w-0 h-full min-h-[300px]
        p-7 lg:p-8
        flex flex-col
        bg-white/[0.08]
        backdrop-blur-[12px]
        hover:bg-[#3D50D0]
        focus-within:bg-[#3D50D0]
        transition-colors duration-300
      "
    >
      {/* Outlined icon tile (top-left) — matches WhyBrands / Industries */}
      <div
        className="
          flex items-center justify-center
          w-[56px] h-[56px]
          shrink-0
          mb-10 lg:mb-12
          border border-white/20
          text-white
          group-hover:border-white/50
          group-focus-within:border-white/50
          transition-colors duration-300
          [&>svg]:w-[24px]
          [&>svg]:h-[24px]
        "
      >
        <Icon />
      </div>

      {/* Service title */}
      <h3
        className="
          text-white
          text-[20px]
          font-semibold
          leading-[1.3]
          mb-3
          transition-colors duration-300
        "
      >
        {capability.title}
      </h3>

      {/* Description */}
      <p
        className="
          text-white/70
          text-[14px]
          font-medium
          leading-[1.7]
          flex-1
          group-hover:text-white/95
          group-focus-within:text-white/95
          transition-colors duration-300
        "
      >
        {capability.body}
      </p>

      {/* Explore link — matches WhyBrands/Industries proof+arrow row */}
      <a
        href="#capabilities"
        aria-label={`Explore ${capability.title}`}
        className="
          group/link
          mt-6
          flex items-center justify-between gap-3
        "
      >
        <span
          className="
            text-[12px]
            font-medium
            leading-[1.5]
            text-white
            transition-colors
            duration-300
          "
        >
          Explore Solutions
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
            group-hover/link:translate-x-1
            transition-all
            duration-300
          "
        >
          <path d="M5 12h14M13 5l7 7-7 7" />
        </svg>
      </a>
    </article>
  );
}

/* Main section */

export default function EverythingOneTeam() {
  const sectionRef = useRef<HTMLElement>(null);
  useGsapReveal(sectionRef);

  return (
    <section
      ref={sectionRef}
      className="relative isolate overflow-hidden py-14 lg:py-20"
      style={{ background:"linear-gradient(180deg, #101010 0%, #101010 60%, #101010 100%)",}}
    >
      <div
        data-parallax
        data-parallax-speed="0.4"
        aria-hidden="true"
        className="pointer-events-none absolute left-[4%] top-[12%] h-[400px] w-[400px] rounded-full blur-[130px] z-0"
        style={{
          background:
            "radial-gradient(circle, rgba(61,80,208,0.14) 0%, transparent 70%)",
        }}
      />
      <div
        data-parallax
        data-parallax-speed="0.6"
        aria-hidden="true"
        className="pointer-events-none absolute right-[5%] bottom-[10%] h-[440px] w-[440px] rounded-full blur-[130px] z-0"
        style={{
          background:
            "radial-gradient(circle, rgba(80,200,120,0.10) 0%, transparent 70%)",
        }}
      />
      <div className="relative mx-auto w-full max-w-[1360px] px-6 md:px-8 lg:px-10">

        {/* Centred section heading */}
        <RevealGroup
          className="flex flex-col items-center text-center mb-10 lg:mb-14"
          margin="-100px"
          stagger={0.14}
        >
          {/* Eyebrow */}
          <RevealItem
            as="div"
            className="text-eyebrow mb-4"
            style={{ color: "#E4EDFF" }}
          >
            What we do
          </RevealItem>

          {/* Main heading */}
          <RevealItem
            as="h2"
            y={60}
            blur={12}
            className="
              headline
              text-[40px]
              md:text-[52px]
              lg:text-[60px]
              leading-[1.03]
              tracking-[-0.02em]
              text-white
              max-w-[1100px]
            "
            style={{
              fontWeight: 800,
            }}
          >
            Six services,{" "}
            <span
              className="
                font-extrabold
                bg-gradient-to-r
                from-[#3D50D0]
                to-[#50C878]
                bg-clip-text
                text-transparent
              "
            >
              delivered as one.
            </span>
          </RevealItem>

          {/* Section description */}
          <RevealItem
            as="p"
            className="
              mt-5
              text-white/75
              font-medium
              text-[15px]
              leading-[1.75]
              max-w-[760px]
            "
          >
            The six capabilities most enterprises buy from
            three different partners — contact centre, AI,
            back-office, automation, trust &amp; safety,
            analytics — run end-to-end by one named Telesix
            team, with one SLA, one invoice and one weekly
            scorecard.
          </RevealItem>

        </RevealGroup>

        {/* Main three-column layout */}
        <div
          className="
            grid
            grid-cols-1
            md:grid-cols-2
            lg:grid-cols-[1fr_1.05fr_1fr]
            gap-5 lg:gap-8
            items-stretch
          "
        >

          {/* Left three services */}
          <RevealGroup
            className="
              grid grid-rows-3
              gap-3 lg:gap-4
              min-w-0
              lg:col-start-1
              lg:row-start-1
            "
            margin="-80px"
            stagger={0.12}
          >
            {capabilities.slice(0, 3).map((capability) => (
              <RevealItem key={capability.num}>
                <ServiceCard capability={capability} />
              </RevealItem>
            ))}
          </RevealGroup>

          {/* Existing centre image */}
          <Reveal
            y={70}
            blur={12}
            duration={1.1}
            delay={0.15}
            className="
              group relative
              overflow-hidden
              min-w-0
              min-h-[320px]
              md:col-span-2
              md:min-h-[380px]
              lg:col-span-1
              lg:col-start-2
              lg:row-start-1
              lg:min-h-0
              bg-[#DCE5F0]
            "
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/capabilities-team.webp"
              alt="Business professionals collaborating in a modern office"
              loading="lazy"
              className="
                absolute inset-0
                w-full h-full
                object-cover object-center
                transition-transform duration-1000
                group-hover:scale-105
              "
            />

            <div
              aria-hidden="true"
              className="
                absolute inset-0
                pointer-events-none
                bg-gradient-to-t
                from-[#0B1221]/10
                via-transparent
                to-white/5
              "
            />
          </Reveal>

          {/* Right three services */}
          <RevealGroup
            className="
              grid grid-rows-3
              gap-3 lg:gap-4
              min-w-0
              lg:col-start-3
              lg:row-start-1
            "
            margin="-80px"
            stagger={0.12}
            delayChildren={0.15}
          >
            {capabilities.slice(3, 6).map((capability) => (
              <RevealItem key={capability.num}>
                <ServiceCard capability={capability} />
              </RevealItem>
            ))}
          </RevealGroup>

        </div>
      </div>
    </section>
  );
}

/* Contact Centre icon */

function Headset() {
  return (
    <svg
      width="44"
      height="44"
      viewBox="0 0 48 48"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M8 25v-5a16 16 0 0 1 32 0v5" />
      <rect x="5" y="23" width="9" height="14" rx="3" />
      <rect x="34" y="23" width="9" height="14" rx="3" />
      <path d="M38 37v2a5 5 0 0 1-5 5h-7" />
      <rect x="20" y="41" width="7" height="5" rx="2" />
      <path d="M14 15a11 11 0 0 1 20 0" />
    </svg>
  );
}

/* Artificial Intelligence icon */

function Spark() {
  return (
    <svg
      width="44"
      height="44"
      viewBox="0 0 48 48"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect x="12" y="12" width="24" height="24" rx="4" />
      <rect x="18" y="18" width="12" height="12" rx="2" />

      <path d="M18 5v7M24 5v7M30 5v7" />
      <path d="M18 36v7M24 36v7M30 36v7" />
      <path d="M5 18h7M5 24h7M5 30h7" />
      <path d="M36 18h7M36 24h7M36 30h7" />

      <path d="M24 20v8M20 24h8" />
    </svg>
  );
}

/* Transaction Processing icon */

function Transact() {
  return (
    <svg
      width="44"
      height="44"
      viewBox="0 0 48 48"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect x="5" y="5" width="25" height="33" rx="3" />
      <path d="M11 13h13M11 19h13M11 25h8" />

      <circle cx="33" cy="33" r="11" />

      <path d="M27 30h12l-3-3" />
      <path d="M39 36H27l3 3" />
    </svg>
  );
}

/* Digital Transformation icon */

function Gears() {
  return (
    <svg
      width="44"
      height="44"
      viewBox="0 0 48 48"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <circle cx="24" cy="24" r="8" />
      <circle cx="24" cy="24" r="3" />

      <rect x="19" y="2" width="10" height="8" rx="2" />
      <rect x="19" y="38" width="10" height="8" rx="2" />
      <rect x="2" y="19" width="8" height="10" rx="2" />
      <rect x="38" y="19" width="8" height="10" rx="2" />

      <path d="M24 10v6M24 32v6" />
      <path d="M10 24h6M32 24h6" />

      <path d="M10 10l8 8M30 30l8 8" />
      <path d="M38 10l-8 8M18 30l-8 8" />
    </svg>
  );
}

/* Trust, Safety & Compliance icon */

function Shield() {
  return (
    <svg
      width="44"
      height="44"
      viewBox="0 0 48 48"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M24 3L42 11v12c0 11-8 18-18 22C14 41 6 34 6 23V11L24 3z" />

      <path d="M24 9l12 5v9c0 7-5 13-12 16-7-3-12-9-12-16v-9l12-5z" />

      <path d="M18 24l4 4 9-10" />
    </svg>
  );
}

/* Analytics & Intelligence icon */

function Bars() {
  return (
    <svg
      width="44"
      height="44"
      viewBox="0 0 48 48"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect x="3" y="4" width="42" height="36" rx="3" />

      <path d="M10 32h28" />

      <rect x="12" y="22" width="5" height="10" rx="1" />
      <rect x="22" y="16" width="5" height="16" rx="1" />
      <rect x="32" y="10" width="5" height="22" rx="1" />

      <path d="M17 45h14M24 40v5" />
      <path d="M11 16l9-6 7 2" />
    </svg>
  );
}