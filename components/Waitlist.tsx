"use client";

import { motion } from "framer-motion";
import { useState } from "react";

export default function Waitlist() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!email) return;
    setLoading(true);
    // Simulate async submit
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
    }, 900);
  }

  return (
    <section id="waitlist" className="relative py-24 px-6 overflow-hidden bg-[#0A0F1E]">
      {/* Large gold radial glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 70% 60% at 50% 100%, rgba(201,162,39,0.08) 0%, transparent 70%)",
        }}
      />

      <div className="max-w-2xl mx-auto relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <p className="text-xs font-semibold tracking-[0.2em] text-[#C9A227] uppercase mb-4">
            Be First
          </p>
          <h2 className="font-[family-name:var(--font-syne)] font-bold text-4xl sm:text-5xl text-[#F0EDE8] leading-tight mb-3">
            Bombay&apos;s most electric
            <br />
            bar is coming.
          </h2>
          <p className="text-[#8B8FA8] mb-3">
            Lower Parel / BKC · 2026 · Limited early access
          </p>

          {/* Kaudi reward callout */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[rgba(201,162,39,0.08)] border border-[rgba(201,162,39,0.25)] mb-10">
            <span className="text-sm font-semibold text-[#C9A227]">🪙</span>
            <span className="text-sm text-[#F0EDE8]">
              Early members get{" "}
              <span className="font-bold text-[#C9A227]">2,000 Kaudi</span> on
              first entry
            </span>
          </div>
        </motion.div>

        {/* Form or success */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.15 }}
        >
          {submitted ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="glass-card rounded-2xl px-8 py-10"
            >
              <div className="text-4xl mb-4">🎉</div>
              <h3 className="font-[family-name:var(--font-syne)] font-bold text-2xl text-[#F0EDE8] mb-2">
                You&apos;re on the list.
              </h3>
              <p className="text-[#8B8FA8]">
                We&apos;ll reach out with early access details. Your 2,000 Kaudi
                welcome bonus is locked in.
              </p>
            </motion.div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="flex flex-col sm:flex-row gap-3">
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="your@email.com"
                  className="flex-1 bg-[#0E1428] border border-[rgba(201,162,39,0.25)] rounded-xl px-5 py-3.5 text-sm text-[#F0EDE8] placeholder-[#8B8FA8] focus:outline-none focus:border-[#C9A227] transition-colors"
                />
                <button
                  type="submit"
                  disabled={loading}
                  className="px-7 py-3.5 rounded-xl bg-[#C9A227] text-[#080C18] font-bold text-sm tracking-wide hover:bg-[#F5A623] transition-colors disabled:opacity-70 whitespace-nowrap shadow-lg shadow-[rgba(201,162,39,0.2)]"
                >
                  {loading ? "Securing..." : "Secure My Spot"}
                </button>
              </div>
              <p className="text-xs text-[#8B8FA8]">
                No spam. Just early access and your Kaudi bonus.
              </p>
            </form>
          )}
        </motion.div>

        {/* Social proof counter */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="mt-8 text-sm text-[#8B8FA8]"
        >
          <span className="text-[#C9A227] font-semibold">1,247 people</span>{" "}
          already on the list
        </motion.p>
      </div>
    </section>
  );
}
