"use client";

import { motion } from "framer-motion";

type Industry = { name: string; icon: () => React.ReactElement };

const industries: Industry[] = [
  { name: "E-commerce and D2C", icon: Bag },
  { name: "Banking and financial services", icon: Bank },
  { name: "Healthcare", icon: Heart },
  { name: "Travel and hospitality", icon: Plane },
  { name: "SaaS and technology", icon: Cloud },
  { name: "Logistics", icon: Truck },
  { name: "Telecom", icon: Signal },
  { name: "EdTech", icon: Cap },
  { name: "Retail", icon: Store },
  { name: "Utilities and energy", icon: Bolt },
];

const EASE = [0.22, 1, 0.36, 1] as const;

export default function Industries() {
  return (
    <section className="relative py-28">
      <div className="relative mx-auto max-w-[1280px] px-6 lg:px-10">
        {/* Section header — centered stack. */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-120px" }}
          transition={{ duration: 0.8, ease: EASE }}
          className="flex flex-col items-center text-center mb-14"
        >
          <div className="text-eyebrow mb-5" style={{ color: "#C8A855" }}>
            Industries we serve
          </div>
          <h2
            className="headline text-[44px] md:text-[68px] text-brand-ivory leading-[1.03] max-w-[1000px]"
            style={{ fontWeight: 900 }}
          >
            Built for the industries{" "}
            <span style={{ color: "#C8A855" }} className="font-light">
              that never close.
            </span>
          </h2>
          <p className="mt-6 text-brand-ivory/65 text-[15px] md:text-[16px] leading-[1.7] max-w-[620px] font-light">
            Customer operations that run across time zones, languages and
            regulations — scored, coached and reported every week, in the
            industries where one slow reply costs a customer.
          </p>
        </motion.div>

        {/* Industry grid — bare icon + label, Cisco logo-wall pattern. */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7, ease: EASE }}
          className="flex flex-wrap justify-center items-center gap-x-16 gap-y-14 max-w-[1200px] mx-auto"
        >
          {industries.map(({ name, icon: Icon }, i) => (
            <motion.div
              key={name}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.4, delay: i * 0.04, ease: EASE }}
              whileHover={{ y: -2 }}
              className="flex items-center gap-4 group"
            >
              <span
                className="shrink-0 transition-colors [&>svg]:w-7 [&>svg]:h-7"
                style={{ color: "#C8A855" }}
              >
                <Icon />
              </span>
              <span className="text-[17px] md:text-[19px] text-brand-ivory font-medium leading-tight whitespace-nowrap">
                {name}
              </span>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

/* Filled icons — fill="currentColor" so they pick up the gold tint. */
function Bag() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
      <path d="M7 6V5a5 5 0 0 1 10 0v1h3.3a1 1 0 0 1 1 1.08l-1.1 13A2 2 0 0 1 18.2 22H5.8a2 2 0 0 1-2-1.92l-1.1-13A1 1 0 0 1 3.7 6H7Zm2 0h6V5a3 3 0 0 0-6 0v1Z" />
    </svg>
  );
}
function Bank() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 2.5 2 7.5V10h20V7.5L12 2.5ZM4 11v7H3v3h18v-3h-1v-7h-3v7h-2v-7h-2v7h-2v-7H9v7H7v-7H4Z" />
    </svg>
  );
}
function Heart() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 21s-7.5-4.6-10-9.3C.5 8.3 2.1 4 6.2 4c2.3 0 4 1.3 5.1 3.1h1.4C13.8 5.3 15.5 4 17.8 4c4.1 0 5.7 4.3 4.2 7.7C19.5 16.4 12 21 12 21Z" />
    </svg>
  );
}
function Plane() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
      <path d="M21.5 2.5 2 10l6.8 2.3L13 9l-3 4 2.3 6.8L21.5 2.5Z" />
    </svg>
  );
}
function Cloud() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
      <path d="M6.5 19a4.5 4.5 0 0 1-.5-9 6 6 0 0 1 11.5-.5A4.5 4.5 0 0 1 17.5 19h-11Z" />
    </svg>
  );
}
function Truck() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
      <path d="M2 6h12v9h-1a2 2 0 1 0-4 0H8a2 2 0 1 0-4 0H2V6Zm14 3h3.3l2.7 3v3h-1a2 2 0 1 0-4 0h-1V9Z" />
      <circle cx="6" cy="17" r="2" />
      <circle cx="17" cy="17" r="2" />
    </svg>
  );
}
function Signal() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
      <path d="M3 19h2v3H3v-3Zm4-4h2v7H7v-7Zm4-4h2v11h-2V11Zm4-4h2v15h-2V7Zm4-4h2v19h-2V3Z" />
    </svg>
  );
}
function Cap() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 3 1 9l11 6 9-4.9V17h2V9L12 3Zm-7 9.5V16c0 1.9 3.5 3.5 7 3.5s7-1.6 7-3.5v-3.5l-7 3.8-7-3.8Z" />
    </svg>
  );
}
function Store() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
      <path d="M3 3h18v2l-1.5 4a3 3 0 0 1-5-.7A3 3 0 0 1 12 10a3 3 0 0 1-2.5-1.7A3 3 0 0 1 4.5 9L3 5V3Zm1 8.4a4.8 4.8 0 0 0 3-.4 4.8 4.8 0 0 0 5 0 4.8 4.8 0 0 0 5 0 4.8 4.8 0 0 0 3 .4V21H4v-9.6ZM10 14v5h4v-5h-4Z" />
    </svg>
  );
}
function Bolt() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
      <path d="M13 2 3 14h7l-1 8 11-13h-8l1-7Z" />
    </svg>
  );
}
