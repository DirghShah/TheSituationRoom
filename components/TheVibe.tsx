"use client";

import { motion } from "framer-motion";
import { useState, useEffect } from "react";

const mockMarkets = [
  { market: "MI to win next wicket", odds: "1.4×", pool: "12,400K", direction: "up" },
  { market: "Nifty above 24,500 at close", odds: "2.1×", pool: "8,200K", direction: "down" },
  { market: "Budget deficit > 5.5% GDP", odds: "3.2×", pool: "5,600K", direction: "up" },
  { market: "Rahul scores 50+ tonight", odds: "1.8×", pool: "3,100K", direction: "up" },
  { market: "Bitcoin above $100K by Friday", odds: "2.8×", pool: "9,800K", direction: "down" },
  { market: "Table 7 wins beer pong", odds: "2.0×", pool: "1,200K", direction: "up" },
];

export default function TheVibe() {
  const [liveIndex, setLiveIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setLiveIndex((prev) => (prev + 1) % mockMarkets.length);
    }, 2200);
    return () => clearInterval(interval);
  }, []);

  return (
    <section id="vibe" className="relative py-24 px-6 overflow-hidden">
      <div className="rangoli-bg" />

      {/* Ambient glow */}
      <div
        className="absolute bottom-0 left-0 w-96 h-96 rounded-full pointer-events-none"
        style={{ background: "radial-gradient(circle, rgba(0,212,170,0.04) 0%, transparent 70%)" }}
      />

      <div className="max-w-6xl mx-auto relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left: copy */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <p className="text-xs font-semibold tracking-[0.2em] text-[#C9A227] uppercase mb-4">
              The Experience
            </p>
            <h2 className="font-[family-name:var(--font-syne)] font-bold text-4xl sm:text-5xl text-[#F0EDE8] leading-tight mb-6">
              The Vibe
            </h2>
            <div className="section-divider mb-8 max-w-[80px]" />

            <p className="text-lg text-[#8B8FA8] leading-relaxed mb-6">
              LED walls live. Tickers running. Every screen is a market. Every
              table is a trading floor.{" "}
              <span className="text-[#F0EDE8]">
                Everyone in the room has skin in the game.
              </span>
            </p>
            <p className="text-[#8B8FA8] leading-relaxed mb-8">
              The Situation Room is built on a trading-floor aesthetic: data
              feeds on every wall, live Kaudi leaderboards overhead, and a crowd
              that&apos;s genuinely invested in the outcome. Not just watching.
              Participating.
            </p>

            <div className="inline-block border border-[rgba(201,162,39,0.3)] rounded-xl px-5 py-3">
              <p className="font-[family-name:var(--font-mono)] text-xs text-[#8B8FA8]">
                <span className="text-[#C9A227]">Think</span> Bloomberg Terminal{" "}
                <span className="text-[#C9A227]">meets</span> nightclub.
              </p>
            </div>
          </motion.div>

          {/* Right: mock live market board */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="glass-card rounded-2xl overflow-hidden"
          >
            {/* Board header */}
            <div className="flex items-center justify-between px-5 py-3 border-b border-[rgba(201,162,39,0.15)] bg-[#0A0F1E]">
              <div className="flex items-center gap-2">
                <span className="live-dot w-2 h-2 rounded-full bg-[#00D4AA] inline-block" />
                <span className="font-[family-name:var(--font-mono)] text-xs text-[#8B8FA8] tracking-widest uppercase">
                  Live Markets — Tonight
                </span>
              </div>
              <span className="font-[family-name:var(--font-mono)] text-xs text-[#C9A227]">
                {mockMarkets.length} active
              </span>
            </div>

            {/* Market rows */}
            <div className="divide-y divide-[rgba(201,162,39,0.08)]">
              {mockMarkets.map((m, i) => (
                <motion.div
                  key={m.market}
                  animate={
                    i === liveIndex
                      ? {
                          backgroundColor:
                            m.direction === "up"
                              ? "rgba(0,212,170,0.06)"
                              : "rgba(255,59,59,0.06)",
                        }
                      : { backgroundColor: "transparent" }
                  }
                  transition={{ duration: 0.4 }}
                  className="flex items-center justify-between px-5 py-3.5"
                >
                  <div className="flex-1 min-w-0 pr-4">
                    <p className="text-xs text-[#F0EDE8] truncate">{m.market}</p>
                    <p className="text-[10px] text-[#8B8FA8] mt-0.5 font-[family-name:var(--font-mono)]">
                      Pool: {m.pool} Kaudi
                    </p>
                  </div>
                  <div className="text-right flex-shrink-0">
                    <p
                      className={`font-[family-name:var(--font-mono)] text-sm font-medium ${
                        m.direction === "up" ? "text-[#00D4AA]" : "text-[#FF3B3B]"
                      }`}
                    >
                      {m.odds}
                    </p>
                    <p className="text-[10px] text-[#8B8FA8]">return</p>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Board footer */}
            <div className="px-5 py-3 bg-[#0A0F1E] border-t border-[rgba(201,162,39,0.15)]">
              <p className="font-[family-name:var(--font-mono)] text-[10px] text-[#8B8FA8] text-center">
                Simulated — live markets open on launch night
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
