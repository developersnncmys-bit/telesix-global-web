"use client";

import { motion } from "framer-motion";

/* LifeAtTelesix — culture gallery, dark theme.
   Large display headline left, "Explore more" pill right, then a
   clean row of uniform-height vertical photo panels (no staggered
   offsets — all aligned flat at the top). Dark background matches
   the rest of the post-hero chapter. */

const EASE = [0.22, 1, 0.36, 1] as const;

type Panel = { src: string; alt: string };

const PANELS: Panel[] = [
  {
    src: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=700&auto=format&fit=crop&q=80",
    alt: "Team collaboration around a table",
  },
  {
    src: "https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=700&auto=format&fit=crop&q=80",
    alt: "Diverse team in modern office",
  },
  {
    src: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=700&auto=format&fit=crop&q=80",
    alt: "Business strategy meeting",
  },
  {
    src: "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?w=700&auto=format&fit=crop&q=80",
    alt: "Team workshop session",
  },
  {
    src: "https://images.unsplash.com/photo-1515187029135-18ee286d815b?w=700&auto=format&fit=crop&q=80",
    alt: "Team celebration moment",
  },
  {
    src: "https://images.unsplash.com/photo-1556761175-5973dc0f32e7?w=700&auto=format&fit=crop&q=80",
    alt: "Colleagues working together",
  },
  {
    src: "https://images.unsplash.com/photo-1542744173-8e7e53415bb0?w=700&auto=format&fit=crop&q=80",
    alt: "Focused work at the desk",
  },
  {
    src: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=700&auto=format&fit=crop&q=80",
    alt: "Candid team meeting",
  },
  {
    src: "https://images.unsplash.com/photo-1517048676732-d65bc937f952?w=700&auto=format&fit=crop&q=80",
    alt: "Stand-up discussion in the office",
  },
];

export default function LifeAtTelesix() {
  return (
    <section
      className="relative py-20 lg:py-24 overflow-hidden"
      style={{
        // Flat black surface — matches the dark chapter above/below.
        background: "#000000",
        color: "#FFFFFF",
      }}
    >
      <div className="relative mx-auto max-w-[1360px] px-6 lg:px-10">
        {/* Header row — big headline left, "Explore more" button right */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: EASE }}
          className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6 mb-12 lg:mb-16"
        >
          <h2
            className="text-[48px] md:text-[64px] lg:text-[80px] leading-[0.95] tracking-[-0.02em] font-bold text-white"
            style={{
              fontFamily: "var(--font-hero), system-ui, sans-serif",
            }}
          >
            Life at{" "}
            <span className="font-light" style={{ color: "#5C6EDE" }}>
              Telesix.
            </span>
          </h2>

          <a
            href="#"
            className="inline-flex items-center gap-2 rounded-[10px] px-6 py-3 text-[14px] font-semibold border transition-colors hover:bg-white hover:text-black shrink-0 text-white"
            style={{
              borderColor: "rgba(255, 255, 255, 0.3)",
            }}
          >
            Explore more
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M7 17L17 7M9 7h8v8" />
            </svg>
          </a>
        </motion.div>

        {/* Gallery — DEFAULT state is a 3D fan: every panel is rotated
            based on its distance from the centre so the row reads as a
            curved arc coming toward the viewer (Vertex reference). On
            hover of an individual card it lifts slightly for feedback,
            but the fan itself is the resting pose, not a hover state. */}
        <div className="relative overflow-x-auto lg:overflow-visible overflow-y-visible scrollbar-hide">
          <div
            className="flex items-stretch gap-3 lg:gap-4 min-w-max lg:min-w-0 py-10"
            style={{ perspective: "1800px" }}
          >
            {PANELS.map((panel, i) => {
              // Signed distance from the centre card (negative = left,
              // positive = right). Concave-arc fan: left cards rotate
              // right, right cards rotate left, so every panel face
              // angles toward the viewer. Outer panels push forward
              // slightly in Z + lift up for the curved-cylinder look.
              // Softened rotation + translate so outer cards don't
              // overshoot the gallery container edges.
              const centerIdx = (PANELS.length - 1) / 2;
              const dist = i - centerIdx;
              const rotateY = -dist * 9;                         // softer fan — avoids edge clip
              const translateZ = Math.abs(dist) * 10;            // outer cards closer to viewer
              const liftY = -Math.abs(dist) * 6;                 // outer cards slightly higher

              return (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 32 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  animate={{
                    rotateY,
                    z: translateZ,
                    y: liftY,
                  }}
                  transition={{ duration: 0.65, delay: i * 0.08, ease: EASE }}
                  className="relative flex-none lg:flex-1 w-[130px] sm:w-[160px] lg:w-auto h-[260px] lg:h-[320px] rounded-2xl overflow-hidden group"
                  style={{
                    boxShadow: "0 20px 40px -20px rgba(0, 0, 0, 0.6)",
                    transformStyle: "preserve-3d",
                    transformOrigin: "center bottom",
                  }}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={panel.src}
                    alt={panel.alt}
                    className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  {/* Subtle dark gradient at the bottom for cohesion */}
                  <div
                    aria-hidden
                    className="absolute inset-x-0 bottom-0 h-16 pointer-events-none"
                    style={{
                      background:
                        "linear-gradient(180deg, transparent 0%, rgba(0, 0, 0, 0.5) 100%)",
                    }}
                  />
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
