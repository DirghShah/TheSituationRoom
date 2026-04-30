"use client";

import { motion } from "framer-motion";
import Ticker from "@/components/ui/Ticker";

const stats = [
  { label: "Kaudi on entry", value: "₹1,000" },
  { label: "real money ever", value: "₹0" },
  { label: "prediction traders in India", value: "50M+" },
];

export default function Hero() {
  return (
    <section className="relative min-h-screen flex flex-col overflow-hidden">
      {/* Rangoli background */}
      <div className="rangoli-bg" />

      {/* Radial glow behind headline */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full pointer-events-none"
        style={{
          background:
            "radial-gradient(circle, rgba(201,162,39,0.07) 0%, transparent 70%)",
        }}
      />

      {/* Ticker at very top (after navbar) */}
      <div className="pt-16">
        <Ticker />
      </div>

      {/* Main content */}
      <div className="flex-1 flex flex-col items-center justify-center px-6 py-20 text-center relative z-10">
        {/* Live badge */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[rgba(201,162,39,0.3)] bg-[rgba(201,162,39,0.05)] mb-8"
        >
          <span className="live-dot w-1.5 h-1.5 rounded-full bg-[#00D4AA] inline-block" />
          <span className="text-xs font-medium text-[#8B8FA8] tracking-widest uppercase">
            Coming to Mumbai · 2026
          </span>
        </motion.div>

        {/* Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="font-[family-name:var(--font-syne)] font-extrabold text-5xl sm:text-7xl lg:text-8xl tracking-tight leading-none mb-2"
        >
          <span className="gold-text">THE</span>
          <br />
          <span className="text-[#F0EDE8]">SITUATION</span>
          <br />
          <span className="text-[#F0EDE8]">ROOM</span>
        </motion.h1>

        {/* Devanagari accent */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="text-[#C9A227] text-sm font-medium tracking-widest mt-3 mb-6 opacity-60"
          lang="hi"
        >
          जुआरियों का घर — Bombay's home of the bold
        </motion.p>

        {/* Subheadline */}
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-lg sm:text-xl text-[#8B8FA8] max-w-xl leading-relaxed mb-10"
        >
          Mumbai&apos;s live prediction bar. Bet on IPL, elections, your
          friend&apos;s beer pong game. Winners drink for free.
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.35 }}
          className="flex flex-col sm:flex-row gap-4 mb-16"
        >
          <a
            href="#waitlist"
            className="px-8 py-3.5 rounded-full font-semibold text-sm tracking-wide bg-[#C9A227] text-[#080C18] hover:bg-[#F5A623] transition-colors shadow-lg shadow-[rgba(201,162,39,0.25)]"
          >
            Join the Waitlist
          </a>
          <a
            href="#concept"
            className="px-8 py-3.5 rounded-full font-semibold text-sm tracking-wide border border-[rgba(201,162,39,0.4)] text-[#C9A227] hover:border-[#C9A227] transition-colors"
          >
            How It Works ↓
          </a>
        </motion.div>

        {/* Stat cards */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="flex flex-wrap justify-center gap-4"
        >
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="glass-card rounded-xl px-6 py-4 text-center min-w-[140px]"
            >
              <div className="font-[family-name:var(--font-syne)] font-bold text-2xl gold-text">
                {stat.value}
              </div>
              <div className="text-xs text-[#8B8FA8] mt-1 leading-tight">
                {stat.label}
              </div>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Bottom geometric divider */}
      <div className="section-divider" />
    </section>
  );
}
