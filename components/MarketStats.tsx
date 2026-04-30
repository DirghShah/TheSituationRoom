"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useEffect, useState } from "react";

function CountUp({ to, prefix = "", suffix = "" }: { to: number; prefix?: string; suffix?: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });

  useEffect(() => {
    if (!inView) return;
    let start = 0;
    const duration = 1600;
    const step = 16;
    const increment = to / (duration / step);
    const timer = setInterval(() => {
      start += increment;
      if (start >= to) {
        setCount(to);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, step);
    return () => clearInterval(timer);
  }, [inView, to]);

  return (
    <span ref={ref}>
      {prefix}{count.toLocaleString()}{suffix}
    </span>
  );
}

const stats = [
  {
    value: 18.8,
    prefix: "$",
    suffix: "B",
    label: "India's café & bar market",
    sub: "Mordor Intelligence, 2025",
    color: "text-[#C9A227]",
  },
  {
    value: 50,
    prefix: "",
    suffix: "M+",
    label: "Indians on prediction platforms",
    sub: "Probo, Better Opinions etc.",
    color: "text-[#00D4AA]",
  },
  {
    value: 421,
    prefix: "",
    suffix: "×",
    label: "Growth in prediction trades since 2024",
    sub: "Polymarket monthly volume",
    color: "text-[#F5A623]",
  },
  {
    value: 0,
    prefix: "₹",
    suffix: "",
    label: "Real money that ever changes hands",
    sub: "Fully compliant, always",
    color: "text-[#00D4AA]",
  },
];

export default function MarketStats() {
  return (
    <section id="market" className="relative py-24 px-6 overflow-hidden">
      <div className="rangoli-bg" />

      {/* Radial gold glow center */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 80% 50% at 50% 50%, rgba(201,162,39,0.05) 0%, transparent 70%)",
        }}
      />

      <div className="max-w-6xl mx-auto relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <p className="text-xs font-semibold tracking-[0.2em] text-[#C9A227] uppercase mb-3">
            The Opportunity
          </p>
          <h2 className="font-[family-name:var(--font-syne)] font-bold text-4xl sm:text-5xl text-[#F0EDE8] mb-4">
            Why Now. Why Bombay.
          </h2>
          <p className="text-[#8B8FA8] max-w-xl mx-auto">
            The behaviour already exists. We&apos;re just giving it a home.
          </p>
        </motion.div>

        {/* Stats grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-5 mb-12">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: i * 0.1 }}
              className="glass-card rounded-2xl p-6 text-center"
            >
              <div
                className={`font-[family-name:var(--font-syne)] font-extrabold text-4xl sm:text-5xl mb-2 ${stat.color}`}
              >
                {stat.prefix}
                <CountUp to={stat.value} />
                {stat.suffix}
              </div>
              <p className="text-sm text-[#F0EDE8] font-medium mb-1">{stat.label}</p>
              <p className="text-[10px] text-[#8B8FA8] font-[family-name:var(--font-mono)]">
                {stat.sub}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Pull quote */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="glass-card rounded-2xl px-8 py-6 text-center max-w-3xl mx-auto border-[rgba(201,162,39,0.3)]"
        >
          <p className="text-lg sm:text-xl text-[#F0EDE8] leading-relaxed">
            &quot;Zero venues in India combine prediction markets, live data
            feeds, and nightlife.{" "}
            <span className="text-[#C9A227] font-semibold">
              The white space is total.
            </span>
            &quot;
          </p>
        </motion.div>
      </div>
    </section>
  );
}
