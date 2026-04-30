"use client";

import { motion } from "framer-motion";

const points = [
  {
    icon: "🪙",
    title: "Kaudi tokens only",
    desc: "Every bet is placed in Kaudi — the in-house token guests receive at entry. No rupees, no transfer, no withdrawal.",
  },
  {
    icon: "🏛️",
    title: "Indian gaming law compliant",
    desc: "No real money changes hands at any point. The model mirrors prize-linked game formats fully recognised under Indian law.",
  },
  {
    icon: "🍹",
    title: "Winnings = drinks",
    desc: "Kaudi can only be redeemed at the bar. It's a drink voucher you earned by being right — legally identical to loyalty points.",
  },
];

export default function WhyLegal() {
  return (
    <section className="py-24 px-6 bg-[#0A0F1E]">
      <div className="max-w-5xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <p className="text-xs font-semibold tracking-[0.2em] text-[#C9A227] uppercase mb-4">
              Compliance
            </p>
            <h2 className="font-[family-name:var(--font-syne)] font-bold text-4xl sm:text-5xl text-[#F0EDE8] leading-tight mb-6">
              No real money.
              <br />
              <span className="gold-text">Ever.</span>
            </h2>
            <div className="section-divider mb-8 max-w-[80px]" />
            <p className="text-[#8B8FA8] leading-relaxed">
              The Situation Room runs entirely on Kaudi tokens — earned on
              entry, never purchasable. Winners redeem them at the bar. It&apos;s
              the same model as airline loyalty miles, applied to a nightlife
              experience.
            </p>
          </motion.div>

          {/* Right: points */}
          <div className="space-y-5">
            {points.map((p, i) => (
              <motion.div
                key={p.title}
                initial={{ opacity: 0, x: 24 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="glass-card rounded-xl p-5 flex gap-4 items-start"
              >
                <span className="text-2xl mt-0.5 flex-shrink-0">{p.icon}</span>
                <div>
                  <h3 className="font-[family-name:var(--font-syne)] font-bold text-base text-[#F0EDE8] mb-1">
                    {p.title}
                  </h3>
                  <p className="text-sm text-[#8B8FA8] leading-relaxed">{p.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
