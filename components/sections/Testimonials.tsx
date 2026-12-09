"use client";

import { motion } from "framer-motion";

const quotes = [
  {
    quote:
      "Within weeks, Telesix was handling our chat and email queues end to end. The AI clears the simple questions and their team takes the rest.",
    role: "VP, Customer experience",
    co: "D2C brand, United States",
  },
  {
    quote:
      "They took over our L1 and L2 technical support with a transition plan we could actually follow. Resolution times keep going down.",
    role: "Head of support",
    co: "SaaS company, United States",
  },
  {
    quote:
      "Pricing tied to outcomes, not seats, keeps everyone focused on what matters: resolved conversations and qualified leads.",
    role: "Chief operating officer",
    co: "Services company, United Kingdom",
  },
];

const EASE = [0.22, 1, 0.36, 1] as const;

export default function Testimonials() {
  return (
    <section className="relative py-28">
      <div className="relative mx-auto max-w-[1280px] px-6 lg:px-10">
        {/* Section header — centered stack: eyebrow → headline → pull-quote → description. */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-120px" }}
          transition={{ duration: 0.8, ease: EASE }}
          className="flex flex-col items-center text-center mb-14"
        >
          <div className="text-eyebrow mb-5" style={{ color: "#C8A855" }}>
            Client voices
          </div>
          <h2
            className="headline text-[40px] md:text-[60px] text-brand-ivory leading-[1.05] max-w-[1000px]"
            style={{ fontWeight: 800 }}
          >
            What clients{" "}
            <span style={{ color: "#C8A855" }} className="font-light">
              wake up to.
            </span>
          </h2>
          {/* Emphasis quote — Amethyst accent */}
          <p
            className="mt-5 text-[17px] md:text-[19px] leading-snug"
            style={{ color: "#6541BB" }}
          >
            &ldquo;Six capabilities, one accountable partner.&rdquo;
          </p>
          {/* Supporting body copy — now below the headline, centered */}
          <p className="mt-6 text-brand-ivory/65 text-[15px] md:text-[16px] leading-[1.7] max-w-[620px] font-light">
            Senior operators across D2C, SaaS and services have all made the
            switch. Names withheld on request — outcomes reported from live
            deployments.
          </p>
        </motion.div>

        {/* 3-up testimonial grid — frosted dark cards matching WhyBrands */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {quotes.map((q, i) => (
            <motion.div
              key={q.role}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.7, delay: i * 0.08, ease: EASE }}
              whileHover={{ y: -6 }}
              className="group relative rounded-2xl overflow-hidden p-8 min-h-[340px] flex flex-col"
              style={{
                background: "rgba(255, 255, 255, 0.04)",
                border: "1px solid rgba(255, 255, 255, 0.1)",
                backdropFilter: "blur(16px)",
                WebkitBackdropFilter: "blur(16px)",
                boxShadow:
                  "0 20px 50px -24px rgba(0, 0, 0, 0.5), inset 0 1px 0 rgba(255,255,255,0.06)",
              }}
            >
              {/* Royal Gold quote mark — brand "core" accent */}
              <div
                className="text-[60px] leading-none font-serif"
                style={{ color: "#C8A855" }}
              >
                &ldquo;
              </div>
              {/* Quote body — Jost Light on dark */}
              <p className="mt-4 text-brand-ivory/85 text-[15.5px] leading-[1.6] font-light">
                {q.quote}
              </p>
              {/* Attribution — role in ivory semibold, company in ivory/50 */}
              <div className="mt-auto pt-6 border-t border-white/10">
                <div className="text-brand-ivory font-semibold text-[14.5px]">
                  {q.role}
                </div>
                <div className="text-brand-ivory/50 text-[12.5px] mt-1">
                  {q.co}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
