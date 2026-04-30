"use client";

import { motion } from "framer-motion";

const categories = [
  {
    emoji: "🏏",
    title: "Live Cricket",
    desc: "IPL, Tests, T20s. Ball-by-ball prediction markets. Who hits the next six?",
    tag: "Most popular",
    tagColor: "bg-[rgba(0,212,170,0.1)] text-[#00D4AA]",
  },
  {
    emoji: "📊",
    title: "Breaking News",
    desc: "Budget announcements, RBI rate calls, election results. High-stakes, high-Kaudi.",
    tag: "High stakes",
    tagColor: "bg-[rgba(245,166,35,0.1)] text-[#F5A623]",
  },
  {
    emoji: "🎮",
    title: "PS5 Battles",
    desc: "House screens run FIFA & NBA2K. You back a player or call the scoreline.",
    tag: "Social",
    tagColor: "bg-[rgba(201,162,39,0.1)] text-[#C9A227]",
  },
  {
    emoji: "🎯",
    title: "Bar Games",
    desc: "Darts, beer pong, pool. Challenge anyone in the room for Kaudi. Pure skill.",
    tag: "Friend bets",
    tagColor: "bg-[rgba(245,166,35,0.1)] text-[#F5A623]",
  },
  {
    emoji: "📈",
    title: "Markets",
    desc: "Nifty50, Bitcoin, Sensex. Call the closing price. Finance bros, this one's yours.",
    tag: "Power users",
    tagColor: "bg-[rgba(0,212,170,0.1)] text-[#00D4AA]",
  },
  {
    emoji: "⚡",
    title: "Random Props",
    desc: "Will the next song be Bollywood? What's the DJ playing at midnight? Anyone can win.",
    tag: "Wild card",
    tagColor: "bg-[rgba(255,59,59,0.1)] text-[#FF3B3B]",
  },
];

export default function BetCategories() {
  return (
    <section className="py-24 px-6 bg-[#0A0F1E]">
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
            The Markets
          </p>
          <h2 className="font-[family-name:var(--font-syne)] font-bold text-4xl sm:text-5xl text-[#F0EDE8] mb-4">
            What You Can Bet On
          </h2>
          <p className="text-[#8B8FA8] max-w-xl mx-auto">
            Six categories. One room. Every opinion has a price.
          </p>
        </motion.div>

        {/* Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {categories.map((cat, i) => (
            <motion.div
              key={cat.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: i * 0.08 }}
              className="glass-card rounded-2xl p-6 group hover:bg-[#131A35] transition-colors relative overflow-hidden cursor-default"
            >
              {/* Gold top accent */}
              <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-[#C9A227] to-transparent opacity-0 group-hover:opacity-60 transition-opacity" />

              <div className="flex items-start justify-between mb-4">
                <span className="text-3xl">{cat.emoji}</span>
                <span className={`text-xs font-medium px-2.5 py-1 rounded-full ${cat.tagColor}`}>
                  {cat.tag}
                </span>
              </div>

              <h3 className="font-[family-name:var(--font-syne)] font-bold text-lg text-[#F0EDE8] mb-2">
                {cat.title}
              </h3>
              <p className="text-sm text-[#8B8FA8] leading-relaxed">{cat.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
