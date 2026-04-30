"use client";

import { motion } from "framer-motion";

const founders = [
  { name: "Rahul Verma", role: "Co-Founder" },
  { name: "Rushabh Shah", role: "Co-Founder" },
  { name: "Dirgh Shah", role: "Co-Founder" },
];

export default function BornInBombay() {
  return (
    <section className="relative py-24 px-6 overflow-hidden">
      <div className="rangoli-bg" />

      <div className="max-w-4xl mx-auto relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <p className="text-xs font-semibold tracking-[0.2em] text-[#C9A227] uppercase mb-4">
            Origin Story
          </p>
          <h2 className="font-[family-name:var(--font-syne)] font-bold text-4xl sm:text-5xl text-[#F0EDE8] mb-6">
            Born in a WhatsApp group
            <br />
            <span className="gold-text">in Bombay.</span>
          </h2>
          <div className="section-divider mb-8 max-w-[80px] mx-auto" />
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-lg text-[#8B8FA8] leading-relaxed max-w-2xl mx-auto mb-4"
        >
          It started with a simple message:{" "}
          <span className="text-[#F0EDE8] italic">
            &quot;let&apos;s make that situation room bar in Bombay.&quot;
          </span>{" "}
          Three people who live the Mumbai nightlife, trade markets, and thought
          the city deserved something genuinely new.
        </motion.p>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-[#8B8FA8] leading-relaxed max-w-2xl mx-auto mb-12"
        >
          Not another rooftop bar. Not a sports lounge. A genuine hybrid: the
          intellectual energy of a trading floor with the social heat of the
          city&apos;s best nights out.
        </motion.p>

        {/* Founders */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="flex flex-wrap justify-center gap-4"
        >
          {founders.map((f) => (
            <div
              key={f.name}
              className="glass-card rounded-xl px-7 py-4 text-center min-w-[160px]"
            >
              {/* Initials avatar */}
              <div className="w-10 h-10 rounded-full bg-[rgba(201,162,39,0.1)] border border-[rgba(201,162,39,0.3)] flex items-center justify-center mx-auto mb-3">
                <span className="font-[family-name:var(--font-syne)] font-bold text-sm text-[#C9A227]">
                  {f.name
                    .split(" ")
                    .map((n) => n[0])
                    .join("")}
                </span>
              </div>
              <p className="font-[family-name:var(--font-syne)] font-semibold text-sm text-[#F0EDE8]">
                {f.name}
              </p>
              <p className="text-xs text-[#8B8FA8] mt-0.5">{f.role}</p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
