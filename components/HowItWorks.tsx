"use client";

import { motion } from "framer-motion";

const steps = [
  {
    number: "01",
    title: "Enter",
    subtitle: "Every guest gets 1,000 Kaudi",
    body: "Walk in, no top-ups, no transfers. That stack is yours. The only way to grow it is to outthink the room.",
    icon: (
      <svg viewBox="0 0 32 32" fill="none" className="w-7 h-7">
        <circle cx="16" cy="16" r="14" stroke="#C9A227" strokeWidth="1.5" />
        <path d="M10 16h12M16 10l6 6-6 6" stroke="#C9A227" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    number: "02",
    title: "Bet",
    subtitle: "Back your conviction",
    body: "Predict live IPL, budget calls, or challenge the guy at table 4 to darts. Every market closes in real time.",
    icon: (
      <svg viewBox="0 0 32 32" fill="none" className="w-7 h-7">
        <path d="M6 24l6-8 5 4 5-10 4 6" stroke="#C9A227" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="24" cy="8" r="3" stroke="#C9A227" strokeWidth="1.5" />
      </svg>
    ),
  },
  {
    number: "03",
    title: "Drink",
    subtitle: "Redeem at the bar",
    body: "Convert Kaudi winnings into cocktails, craft beer, or a bottle for the table. A great night costs you nothing.",
    icon: (
      <svg viewBox="0 0 32 32" fill="none" className="w-7 h-7">
        <path d="M10 6h12l-2 10H12L10 6Z" stroke="#C9A227" strokeWidth="1.5" strokeLinejoin="round" />
        <path d="M14 16v8M18 16v8M11 24h10" stroke="#C9A227" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    ),
  },
];

export default function HowItWorks() {
  return (
    <section id="concept" className="relative py-24 px-6">
      <div className="rangoli-bg" />
      <div className="max-w-5xl mx-auto relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <p className="text-xs font-semibold tracking-[0.2em] text-[#C9A227] uppercase mb-3">
            The Mechanic
          </p>
          <h2 className="font-[family-name:var(--font-syne)] font-bold text-4xl sm:text-5xl text-[#F0EDE8]">
            How It Works
          </h2>
        </motion.div>

        {/* Steps */}
        <div className="grid md:grid-cols-3 gap-6">
          {steps.map((step, i) => (
            <motion.div
              key={step.number}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.12 }}
              className="glass-card rounded-2xl p-8 relative overflow-hidden group hover:border-[rgba(201,162,39,0.4)] transition-colors"
            >
              {/* Large number background */}
              <span className="absolute -top-4 -right-2 font-[family-name:var(--font-syne)] font-extrabold text-8xl text-[rgba(201,162,39,0.04)] select-none">
                {step.number}
              </span>

              {/* Gold top border accent */}
              <div className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-[#C9A227] to-transparent opacity-60 group-hover:opacity-100 transition-opacity" />

              <div className="mb-5">{step.icon}</div>

              <p className="font-[family-name:var(--font-mono)] text-xs text-[#C9A227] tracking-widest mb-2">
                STEP {step.number}
              </p>
              <h3 className="font-[family-name:var(--font-syne)] font-bold text-2xl text-[#F0EDE8] mb-1">
                {step.title}
              </h3>
              <p className="text-sm font-semibold text-[#C9A227] mb-3">
                {step.subtitle}
              </p>
              <p className="text-sm text-[#8B8FA8] leading-relaxed">{step.body}</p>
            </motion.div>
          ))}
        </div>

        {/* Kaudi callout */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="mt-10 text-center"
        >
          <p className="text-sm text-[#8B8FA8]">
            <span className="text-[#C9A227] font-semibold">Kaudi</span> — named
            after India&apos;s oldest currency, the cowrie shell. Earned, never
            bought.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
