"use client";

import { motion } from "framer-motion";

const links = [
  { label: "Concept", href: "#concept" },
  { label: "Events", href: "#events" },
  { label: "The Vibe", href: "#vibe" },
  { label: "For Investors", href: "#market" },
  { label: "Contact", href: "mailto:hello@thesituationroom.in" },
];

export default function Footer() {
  return (
    <footer className="relative py-16 px-6 bg-[#080C18] overflow-hidden">
      {/* Rangoli bottom decoration */}
      <div
        className="absolute bottom-0 left-0 right-0 h-32 pointer-events-none opacity-[0.03]"
        style={{
          backgroundImage: "url('/patterns/rangoli.svg')",
          backgroundRepeat: "repeat-x",
          backgroundSize: "120px 120px",
          backgroundPosition: "bottom",
        }}
      />

      <div className="max-w-6xl mx-auto relative z-10">
        {/* Top section */}
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8 pb-10 border-b border-[rgba(201,162,39,0.15)]">
          {/* Logo + tagline */}
          <div>
            <p className="font-[family-name:var(--font-syne)] font-extrabold text-xl tracking-widest gold-text mb-1">
              THE SITUATION ROOM
            </p>
            <p className="text-sm text-[#8B8FA8]">
              Mumbai&apos;s live prediction bar · Coming 2026
            </p>
          </div>

          {/* Nav links */}
          <nav className="flex flex-wrap gap-x-6 gap-y-2">
            {links.map((l) => (
              <a
                key={l.label}
                href={l.href}
                className="text-sm text-[#8B8FA8] hover:text-[#C9A227] transition-colors"
              >
                {l.label}
              </a>
            ))}
          </nav>
        </div>

        {/* Bottom bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#8B8FA8]">
          <p>© 2026 The Situation Room, Mumbai. All rights reserved.</p>
          <p className="font-[family-name:var(--font-mono)] text-[#C9A227] opacity-60">
            All Kaudi are non-transferable · For fun only
          </p>
        </div>
      </div>
    </footer>
  );
}
