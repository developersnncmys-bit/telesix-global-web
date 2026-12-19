"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { useGsapReveal } from "@/lib/useGsapReveal";

/* FinalCTA — rebuilt as a flat enquiry block (Dec 2026 BPO pivot).
   Replaces the earlier 200vh pinned/un-dock scroll choreography with a
   two-column lead-form layout modeled on TP's "Connect with our experts"
   section. Left column: pitch + trust signals. Right column: multi-field
   form. Submit is UI-only for now (console.log placeholder) until the
   real backend endpoint is wired. */

const EASE = [0.22, 1, 0.36, 1] as const;

const INTEREST_OPTIONS = [
  "Services evaluation",
  "Specific operational problem",
  "RFP / RFI response",
  "Partnership / referral",
  "General information",
];

const INDUSTRY_OPTIONS = [
  "Banking & Financial Services",
  "Healthcare",
  "Retail & eCommerce",
  "Technology",
  "Travel & Hospitality",
  "Telecom & Media",
  "Insurance",
  "Energy & Utilities",
  "Logistics & Supply Chain",
  "Public Sector",
  "Other",
];

const SERVICE_OPTIONS = [
  "Contact Centre & CX",
  "Artificial Intelligence",
  "Transaction Processing",
  "Digital Transformation & Automation",
  "Trust, Safety & Compliance",
  "Analytics & Intelligence",
  "Multiple / Not sure yet",
];

const REGION_OPTIONS = [
  "North America",
  "Latin America",
  "United Kingdom & Ireland",
  "Europe",
  "Middle East & Africa",
  "India",
  "Asia Pacific",
  "Global / Multiple",
];

const SOURCE_OPTIONS = [
  "Web search",
  "Referral",
  "LinkedIn",
  "Industry event",
  "Analyst report",
  "Other",
];

export default function FinalCTA() {
  const sectionRef = useRef<HTMLElement>(null);
  useGsapReveal(sectionRef);
  const [submitted, setSubmitted] = useState(false);

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const payload = Object.fromEntries(data.entries());
    console.log("[FinalCTA enquiry]", payload);
    setSubmitted(true);
  }

  return (
    <section
      ref={sectionRef}
      id="enquiry"
      className="relative py-24 lg:py-32 overflow-hidden"
      style={{ background: "#000000" }}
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

      <div className="relative mx-auto max-w-[1280px] px-6 lg:px-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        {/* Left column — pitch + trust signals */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: EASE }}
          className="lg:col-span-5 lg:pr-6 lg:sticky lg:top-28 lg:self-start"
        >
          <div className="text-eyebrow mb-5" style={{ color: "#FFFFFF" }}>Start your enquiry</div>
          <h2
            className="headline text-[40px] md:text-[52px] lg:text-[60px] leading-[1.03] tracking-[-0.02em] text-white"
            style={{ fontWeight: 800 }}
          >
            Connect with our{" "}
            <span
              className="font-extrabold bg-gradient-to-r from-[#3D50D0] to-[#50C878] bg-clip-text text-transparent"
            >
              delivery team.
            </span>
          </h2>

          <p className="mt-6 text-white/70 text-[15px] leading-[1.7] max-w-[460px] font-light">
            Tell us the shape of what you&apos;re solving — a named delivery
            lead will come back inside one business day with a short-form
            response and, if useful, a 30-minute discovery call.
          </p>

          {/* Trust signals row — three tight proofs */}
          <div className="mt-10 space-y-5">
            {[
              { k: "One business day", v: "Response from a named delivery lead" },
              { k: "No forced calendar hop", v: "Short-form answer first; call only if useful" },
              { k: "NDA on request", v: "Full case packs and reference calls under NDA" },
            ].map((item) => (
              <div key={item.k} className="flex items-start gap-3">
                <span
                  className="mt-[6px] h-2 w-2 rounded-full shrink-0"
                  style={{ background: "#3D50D0", boxShadow: "0 0 10px #3D50D099" }}
                />
                <div>
                  <div className="text-white text-[13.5px] font-semibold">{item.k}</div>
                  <div className="text-white/60 text-[12.5px] leading-[1.55] mt-0.5">{item.v}</div>
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Right column — form */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, delay: 0.15, ease: EASE }}
          className="lg:col-span-7"
        >
          <div
            className="relative rounded-2xl p-7 lg:p-10 overflow-hidden"
            style={{
              background: "rgba(255, 255, 255, 0.03)",
              border: "1px solid rgba(255, 255, 255, 0.08)",
              backdropFilter: "blur(20px)",
              WebkitBackdropFilter: "blur(20px)",
              boxShadow:
                "0 40px 80px -30px rgba(0,0,0,0.5), inset 0 1px 0 rgba(255,255,255,0.06)",
            }}
          >
            {submitted ? (
              <SuccessState />
            ) : (
              <form onSubmit={onSubmit} className="space-y-7">
                {/* Group 1 — About you */}
                <FieldGroup title="About you">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    <Field label="Your name" name="name" required placeholder="First and last" />
                    <Field label="Work email" name="email" required type="email" placeholder="you@company.com" />
                    <Field label="Company" name="company" required placeholder="Company name" />
                    <Field label="Your role" name="role" placeholder="e.g. VP Customer Experience" />
                  </div>
                </FieldGroup>

                {/* Group 2 — About the enquiry */}
                <FieldGroup title="About the enquiry">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    <Select label="Reason for contact" name="reason" options={INTEREST_OPTIONS} required />
                    <Select label="Industry" name="industry" options={INDUSTRY_OPTIONS} required />
                    <Select label="Service interest" name="service" options={SERVICE_OPTIONS} required />
                    <Select label="Region to be served" name="region" options={REGION_OPTIONS} required />
                  </div>

                  <div className="mt-5">
                    <label className="block text-[11px] tracking-[0.22em] uppercase text-white/55 font-semibold mb-2">
                      What are you solving?
                    </label>
                    <textarea
                      name="message"
                      rows={4}
                      placeholder="A short paragraph on scope, scale and any hard deadlines helps us route to the right delivery lead."
                      className="w-full rounded-lg bg-white/[0.03] border border-white/10 hover:border-white/25 focus:border-white/40 focus:bg-white/[0.06] focus:outline-none text-white text-[14px] px-4 py-3 placeholder:text-white/30 transition-all resize-none"
                    />
                  </div>
                </FieldGroup>

                {/* Group 3 — Context */}
                <FieldGroup title="How we met">
                  <Select label="How did you hear about us?" name="source" options={SOURCE_OPTIONS} />
                </FieldGroup>

                {/* Divider before consent + submit */}
                <div className="h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />

                <label className="flex items-start gap-3 text-white/70 text-[12.5px] leading-[1.6] cursor-pointer">
                  <input
                    type="checkbox"
                    name="consent"
                    required
                    className="mt-[3px] shrink-0 accent-white"
                  />
                  <span>
                    I agree Telesix Global may contact me about my enquiry.
                    See our{" "}
                    <a href="#" className="underline underline-offset-2 hover:text-white">
                      privacy notice
                    </a>
                    .
                  </span>
                </label>

                <div className="flex items-center justify-between gap-4 flex-wrap">
                  <button
                    type="submit"
                    className="bg-white text-black text-[14px] font-semibold px-8 py-3.5 hover:bg-white/90 transition-colors"
                    style={{ borderRadius: 10 }}
                  >
                    Send enquiry
                  </button>
                  <span className="text-white/45 text-[11px] tracking-[0.15em] uppercase">
                    Reply within 1 business day
                  </span>
                </div>
              </form>
            )}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

/* --- Field components --- */

function FieldGroup({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <div className="flex items-center gap-3 mb-4">
        <span className="h-px flex-1 bg-white/10" />
        <span className="text-[10px] tracking-[0.3em] uppercase font-semibold text-white/50">
          {title}
        </span>
        <span className="h-px flex-1 bg-white/10" />
      </div>
      {children}
    </div>
  );
}

function Field({
  label,
  name,
  type = "text",
  required,
  placeholder,
}: {
  label: string;
  name: string;
  type?: string;
  required?: boolean;
  placeholder?: string;
}) {
  return (
    <div>
      <label className="block text-[11px] tracking-[0.22em] uppercase text-white/55 font-semibold mb-2">
        {label}
        {required && <span className="ml-1 text-white/60">*</span>}
      </label>
      <input
        type={type}
        name={name}
        required={required}
        placeholder={placeholder}
        className="w-full rounded-lg bg-white/[0.03] border border-white/10 hover:border-white/25 focus:border-white/40 focus:bg-white/[0.06] focus:outline-none text-white text-[14px] px-4 py-3 placeholder:text-white/30 transition-all"
      />
    </div>
  );
}

function Select({
  label,
  name,
  options,
  required,
}: {
  label: string;
  name: string;
  options: string[];
  required?: boolean;
}) {
  const [open, setOpen] = useState(false);
  const [value, setValue] = useState("");
  const wrapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    function onDoc(e: MouseEvent) {
      if (!wrapRef.current?.contains(e.target as Node)) setOpen(false);
    }
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") setOpen(false);
    }
    document.addEventListener("mousedown", onDoc);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDoc);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <div ref={wrapRef} className="relative">
      <label className="block text-[11px] tracking-[0.22em] uppercase text-white/55 font-semibold mb-2">
        {label}
        {required && <span className="ml-1 text-white/60">*</span>}
      </label>

      {/* Hidden input preserves native form submission + :required validation. */}
      <input type="hidden" name={name} value={value} required={required} />

      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        className={`w-full flex items-center justify-between rounded-lg bg-white/[0.03] border text-[14px] px-4 py-3 text-left transition-all ${
          open
            ? "border-white/40 bg-white/[0.06]"
            : "border-white/10 hover:border-white/25"
        }`}
      >
        <span className={value ? "text-white" : "text-white/40"}>
          {value || "Select…"}
        </span>
        <svg
          width="12"
          height="12"
          viewBox="0 0 12 12"
          fill="none"
          stroke="rgba(255,255,255,0.6)"
          strokeWidth="2"
          className={`transition-transform duration-200 ${open ? "rotate-180" : ""}`}
        >
          <path d="M3 5l3 3 3-3" />
        </svg>
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -6, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -6, scale: 0.98 }}
            transition={{ duration: 0.15, ease: [0.2, 0.8, 0.2, 1] }}
            className="absolute z-30 left-0 right-0 mt-2 rounded-lg overflow-hidden"
            style={{
              background: "rgba(14, 12, 22, 0.98)",
              border: "1px solid rgba(255, 255, 255, 0.12)",
              backdropFilter: "blur(20px)",
              WebkitBackdropFilter: "blur(20px)",
              boxShadow:
                "0 20px 40px -10px rgba(0,0,0,0.6), 0 0 0 1px rgba(255,255,255,0.03)",
            }}
          >
            <div className="max-h-[260px] overflow-y-auto py-1.5">
              {options.map((o) => {
                const selected = o === value;
                return (
                  <button
                    key={o}
                    type="button"
                    onClick={() => {
                      setValue(o);
                      setOpen(false);
                    }}
                    className={`w-full text-left px-4 py-2.5 text-[14px] transition-colors flex items-center justify-between ${
                      selected
                        ? "bg-white/[0.08] text-white"
                        : "text-white/85 hover:bg-white/[0.05] hover:text-white"
                    }`}
                  >
                    <span>{o}</span>
                    {selected && (
                      <svg
                        width="14"
                        height="14"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <polyline points="20 6 9 17 4 12" />
                      </svg>
                    )}
                  </button>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function SuccessState() {
  return (
    <div className="py-10 text-center">
      <div
        className="mx-auto h-14 w-14 rounded-full flex items-center justify-center mb-6"
        style={{ background: "linear-gradient(135deg, #C8A855 0%, #C8A855AA 100%)", boxShadow: "0 10px 24px -8px rgba(200,168,85,0.5)" }}
      >
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          <polyline points="20 6 9 17 4 12" />
        </svg>
      </div>
      <h3 className="text-white text-[22px] font-semibold mb-3">Enquiry received.</h3>
      <p className="text-white/70 text-[14px] leading-[1.7] max-w-[380px] mx-auto">
        A named delivery lead will respond within one business day. If you
        included a specific deadline, we&apos;ll acknowledge within 4 hours.
      </p>
    </div>
  );
}
