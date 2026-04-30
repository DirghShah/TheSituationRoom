"use client";

import { motion } from "framer-motion";

const events = [
  {
    emoji: "🏏",
    title: "IPL Season",
    desc: "Full match prediction markets. Ball-by-ball. Every game, every week.",
    frequency: "Weekly · Mar–May",
    highlight: true,
  },
  {
    emoji: "📊",
    title: "Budget Night",
    desc: "The year's most hotly-contested Kaudi event. Call every announcement before it drops.",
    frequency: "Annual · February",
    highlight: false,
  },
  {
    emoji: "🗳️",
    title: "Election Parties",
    desc: "Constituency-by-constituency live seat calls. The room becomes a war room.",
    frequency: "As scheduled",
    highlight: false,
  },
  {
    emoji: "🏎️",
    title: "F1 Race Nights",
    desc: "Lap-by-lap Kaudi action. Pit strategy bets. Who retires? Who overtakes?",
    frequency: "Bi-weekly · Season",
    highlight: false,
  },
  {
    emoji: "₿",
    title: "Crypto Nights",
    desc: "Live price action on Bitcoin, ETH, Nifty. The most volatile Kaudi night of the month.",
    frequency: "Monthly",
    highlight: false,
  },
  {
    emoji: "🎲",
    title: "Weekend Prediction Markets",
    desc: "Open markets every Friday–Sunday. Sport, news, and bar game prop bets.",
    frequency: "Every weekend",
    highlight: false,
  },
];

export default function Events() {
  return (
    <section id="events" className="py-24 px-6 bg-[#0A0F1E]">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <p className="text-xs font-semibold tracking-[0.2em] text-[#C9A227] uppercase mb-3">
            Anchor Events
          </p>
          <h2 className="font-[family-name:var(--font-syne)] font-bold text-4xl sm:text-5xl text-[#F0EDE8] mb-4">
            Every Night Is a Market
          </h2>
          <p className="text-[#8B8FA8] max-w-xl mx-auto">
            Six recurring events designed around India&apos;s biggest cultural
            moments in sport, finance, and politics.
          </p>
        </motion.div>

        {/* Cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {events.map((ev, i) => (
            <motion.div
              key={ev.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: i * 0.08 }}
              className={`glass-card rounded-2xl p-6 relative overflow-hidden group transition-all ${
                ev.highlight ? "border-[rgba(201,162,39,0.4)]" : ""
              }`}
            >
              {/* Highlight top glow */}
              <div
                className={`absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-[#C9A227] to-transparent transition-opacity ${
                  ev.highlight ? "opacity-80" : "opacity-0 group-hover:opacity-50"
                }`}
              />

              {ev.highlight && (
                <span className="absolute top-4 right-4 text-[10px] font-semibold tracking-widest uppercase bg-[#C9A227] text-[#080C18] px-2.5 py-1 rounded-full">
                  Featured
                </span>
              )}

              <span className="text-3xl mb-4 block">{ev.emoji}</span>
              <h3 className="font-[family-name:var(--font-syne)] font-bold text-lg text-[#F0EDE8] mb-2">
                {ev.title}
              </h3>
              <p className="text-sm text-[#8B8FA8] leading-relaxed mb-4">{ev.desc}</p>
              <div className="flex items-center justify-between">
                <span className="font-[family-name:var(--font-mono)] text-[10px] text-[#C9A227] tracking-wide">
                  {ev.frequency}
                </span>
                <button className="text-xs text-[#8B8FA8] hover:text-[#C9A227] transition-colors">
                  Notify me →
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
