"use client";

import { useState } from "react";

/** One illustrative screen, drawn twice: as a wireframe and as finished UI. */
function Screen({ finished }: { finished: boolean }) {
  const ink = "#151412";
  const line = "#8d887d";
  const box = (fill: string) => (finished ? { fill } : { fill: "none", stroke: line, strokeWidth: 1.5 });
  const text = (x: number, y: number, value: string, width: number, size = 13, color = ink, weight = 400) =>
    finished ? (
      <text x={x} y={y} fontSize={size} fill={color} fontWeight={weight}>
        {value}
      </text>
    ) : (
      <rect x={x} y={y - size * 0.65} width={width} height={size * 0.55} fill={line} opacity={0.55} />
    );

  return (
    <svg viewBox="0 0 320 400" className="block h-full w-full" aria-hidden="true">
      <rect width="320" height="400" fill={finished ? "#ffffff" : "#f3f1ec"} />
      {text(24, 46, "Book a visit", 150, 24, ink, 600)}
      {text(24, 70, "Choose a day and a time", 180)}
      {[0, 1, 2, 3, 4].map((i) => {
        const on = i === 1;
        return (
          <g key={i}>
            <rect x={24 + i * 56} y={94} width={48} height={60} {...box(on ? "#2437d6" : "#eeece6")} />
            {text(37 + i * 56, 118, ["Mon", "Tue", "Wed", "Thu", "Fri"][i], 22, 11, on ? "#fff" : ink)}
            {text(40 + i * 56, 140, String(12 + i), 16, 15, on ? "#fff" : ink, 600)}
          </g>
        );
      })}
      {text(24, 188, "Available times", 100, 13, ink, 600)}
      {["09:00", "10:30", "12:00", "14:00", "15:30", "16:00"].map((t, i) => {
        const x = 24 + (i % 3) * 93;
        const y = 202 + Math.floor(i / 3) * 50;
        const on = i === 1;
        return (
          <g key={t}>
            <rect x={x} y={y} width={86} height={40} {...box(on ? "#151412" : "#eeece6")} />
            {text(x + 26, y + 25, t, 34, 13, on ? "#fff" : ink)}
          </g>
        );
      })}
      <rect x={24} y={322} width={272} height={52} {...box("#2437d6")} />
      {text(108, 353, "Confirm booking", 104, 14, "#fff", 600)}
      {!finished && <path d="M24 322 296 374M296 322 24 374" stroke={line} strokeWidth="0.75" />}
    </svg>
  );
}

export function Fidelity() {
  const [value, setValue] = useState(52);

  return (
    <figure className="fidelity mx-auto w-full max-w-[19rem] lg:ml-auto lg:mr-0">
      <div
        className="relative aspect-[4/5] overflow-hidden border border-ink"
        role="img"
        aria-label="An example booking screen shown partly as finished interface and partly as wireframe"
      >
        <div className="absolute inset-0">
          <Screen finished={false} />
        </div>
        <div className="absolute inset-0" style={{ clipPath: `inset(0 ${100 - value}% 0 0)` }}>
          <Screen finished />
        </div>
        <div className="absolute inset-y-0 w-0.5 -translate-x-1/2 bg-cobalt" style={{ left: `${value}%` }} />
      </div>
      <label className="mt-3 block">
        <span className="flex justify-between text-sm">
          <span>Wireframe</span>
          <span>Interface</span>
        </span>
        <input
          type="range"
          min={0}
          max={100}
          value={value}
          onChange={(e) => setValue(Number(e.target.value))}
          className="h-8 w-full cursor-ew-resize"
          aria-label="How much of the finished interface to show"
          aria-valuetext={`${value}% interface`}
        />
      </label>
      <figcaption className="text-sm text-charcoal">Drag to compare. An illustrative screen, not a client project.</figcaption>
    </figure>
  );
}
