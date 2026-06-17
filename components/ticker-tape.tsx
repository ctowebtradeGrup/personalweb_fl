"use client";

const SYMBOLS = [
  { tag: "TS", label: "TypeScript", delta: "+2.1%", up: true },
  { tag: "PY", label: "Python", delta: "+0.8%", up: true },
  { tag: "RST", label: "Rust", delta: "+4.3%", up: true },
  { tag: "SQL", label: "PostgreSQL", delta: "-0.4%", up: false },
  { tag: "RCT", label: "React", delta: "+1.6%", up: true },
  { tag: "K8S", label: "Kubernetes", delta: "+0.9%", up: true },
  { tag: "AWS", label: "AWS", delta: "-0.2%", up: false },
  { tag: "QNT", label: "Quant Models", delta: "+3.7%", up: true },
];

function TickerItems() {
  return (
    <>
      {SYMBOLS.map((s, i) => (
        <span key={i} className="inline-flex items-center gap-1.5 sm:gap-2 px-3 sm:px-5 py-2 whitespace-nowrap">
          <span className="font-mono text-[10px] sm:text-[11px] font-semibold text-ink tracking-wider">
            {s.tag}
          </span>
          <span className="hidden sm:inline font-mono text-[11px] text-muted">{s.label}</span>
          <span
            className={`font-mono text-[10px] sm:text-[11px] tabular ${
              s.up ? "text-accent" : "text-accent-down"
            }`}
          >
            {s.up ? "▲" : "▼"} {s.delta}
          </span>
          <span className="text-line-strong">·</span>
        </span>
      ))}
    </>
  );
}

export function TickerTape() {
  return (
    <div className="border-b border-line bg-surface overflow-hidden">
      <div className="flex ticker-track">
        <div className="flex shrink-0">
          <TickerItems />
        </div>
        <div className="flex shrink-0" aria-hidden="true">
          <TickerItems />
        </div>
      </div>
    </div>
  );
}
