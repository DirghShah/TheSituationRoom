"use client";

const items = [
  { label: "IPL · MI vs RCB", value: "+340 Kaudi", up: true },
  { label: "Budget Night", value: "LIVE NOW", up: true },
  { label: "Nifty50", value: "▼ 0.3%", up: false },
  { label: "Rahul just bet 500 Kaudi on darts", value: "LIVE", up: true },
  { label: "Bitcoin", value: "▲ 2.1%", up: true },
  { label: "Crypto Market", value: "▲ 4.5%", up: true },
  { label: "Beer Pong Table 3", value: "Bet open", up: true },
  { label: "F1 Monaco GP", value: "Race starts in 2h", up: null },
  { label: "PSG vs Arsenal", value: "LIVE · 67'", up: true },
  { label: "Sensex", value: "▲ 0.8%", up: true },
  { label: "Early Access", value: "2,000 Kaudi bonus", up: true },
];

export default function Ticker() {
  // Duplicate items for seamless loop
  const doubled = [...items, ...items];

  return (
    <div className="w-full overflow-hidden bg-[#0E1428] border-y border-[rgba(201,162,39,0.2)] py-2">
      <div className="ticker-track">
        {doubled.map((item, i) => (
          <span
            key={i}
            className="inline-flex items-center gap-2 px-6 font-[family-name:var(--font-mono)] text-xs whitespace-nowrap"
          >
            <span className="text-[#8B8FA8]">{item.label}</span>
            <span
              className={
                item.up === true
                  ? "text-[#00D4AA] font-medium"
                  : item.up === false
                  ? "text-[#FF3B3B] font-medium"
                  : "text-[#C9A227] font-medium"
              }
            >
              {item.value}
            </span>
            <span className="text-[rgba(201,162,39,0.3)] mx-2">·</span>
          </span>
        ))}
      </div>
    </div>
  );
}
