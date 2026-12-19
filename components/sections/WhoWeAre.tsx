"use client";

import { useRef } from "react";
import { RevealGroup, RevealItem } from "@/components/Reveal";
import { useGsapReveal } from "@/lib/useGsapReveal";

const INK = "#000000";
const TEAL = "#ffffff";

export default function WhoWeAre() {
  const sectionRef = useRef<HTMLElement>(null);
  useGsapReveal(sectionRef);

  return (
    <section ref={sectionRef} className="relative py-20 lg:py-28 overflow-hidden bg-transparent">
      <div
        data-parallax
        data-parallax-speed="0.4"
        aria-hidden="true"
        className="pointer-events-none absolute left-[6%] top-[18%] h-[380px] w-[380px] rounded-full blur-[130px] z-0"
        style={{
          background:
            "radial-gradient(circle, rgba(61,80,208,0.14) 0%, transparent 70%)",
        }}
      />
      <div
        data-parallax
        data-parallax-speed="0.6"
        aria-hidden="true"
        className="pointer-events-none absolute right-[8%] bottom-[12%] h-[420px] w-[420px] rounded-full blur-[130px] z-0"
        style={{
          background:
            "radial-gradient(circle, rgba(80,200,120,0.10) 0%, transparent 70%)",
        }}
      />
      <div className="relative mx-auto max-w-[1360px] px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-28 items-start">

          {/* LEFT — eyebrow + heading */}
          <RevealGroup
            className="lg:col-span-6"
            margin="-100px"
            stagger={0.14}
          >
            <RevealItem
              as="div"
              className="mb-5 text-[11px] font-semibold uppercase"
              style={{
                color: TEAL,
                letterSpacing: "0.3em",
              }}
            >
              Who we are
            </RevealItem>

            <RevealItem
              as="h2"
              y={60}
              blur={12}
              className="text-[28px] md:text-[36px] lg:text-[44px] leading-[1.15] tracking-[-0.02em] font-medium text-balance"
              style={{
                fontFamily: "var(--font-headline), var(--font-hero), system-ui",
                color: "#FFFFFF",
              }}
            >
              Telesix is a global partner where people, process, and AI meet.
            </RevealItem>
          </RevealGroup>

          {/* RIGHT — description + CTA button */}
          <RevealGroup
            className="lg:col-span-5 lg:col-start-8 lg:pl-10 lg:pt-4"
            margin="-100px"
            stagger={0.14}
          >
            <RevealItem
              as="p"
              className="text-[15px] md:text-[16px] leading-[1.7] font-normal max-w-[520px]"
              style={{ color: "rgba(255, 255, 255, 0.70)" }}
            >
              We&apos;re a global digital operations company built for the next
              decade of enterprise work. For nearly two decades we&apos;ve helped
              leading brands run and transform mission-critical customer and
              business operations — responsibly, reliably, and at scale, with one
              accountable team across every function.
            </RevealItem>

            <RevealItem
              as="a"
              y={30}
              blur={6}
              href="#capabilities"
              className="group relative mt-8 inline-flex items-center rounded-[8px] py-3.5 pl-16 pr-8 font-semibold text-[14px] overflow-hidden w-fit"
              style={{
                background: "#FFFFFF",
                color: INK,
                boxShadow: "0 12px 28px -12px rgba(255, 255, 255, 0.25)",
              }}
            >
              <span
                className="absolute top-1/2 -translate-y-1/2 h-10 w-10 rounded-[6px] inline-flex items-center justify-center transition-[left] duration-500 ease-out left-[6px] group-hover:left-[calc(100%-46px)]"
                style={{
                  background: INK,
                  color: "#FFFFFF",
                }}
              >
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M5 12h14M13 5l7 7-7 7" />
                </svg>
              </span>

              <span className="transition-transform duration-500 ease-out group-hover:-translate-x-6">
                Explore our services & solutions
              </span>
            </RevealItem>
          </RevealGroup>

        </div>
      </div>
    </section>
  );
}
