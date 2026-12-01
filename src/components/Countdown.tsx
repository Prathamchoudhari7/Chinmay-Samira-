"use client";

import { useSyncExternalStore } from "react";
import { wedding } from "@/data/wedding";

const TARGET = Date.parse(wedding.event.isoDateTime); // absolute instant (IST offset)

function subscribe(onTick: () => void) {
  const id = window.setInterval(onTick, 1000);
  return () => window.clearInterval(id);
}
const getNowSeconds = () => Math.floor(Date.now() / 1000);
/** Server + hydration render shows placeholders → no hydration mismatch. */
const getServerSnapshot = () => null;

const pad = (n: number) => String(n).padStart(2, "0");

const PETALS = Array.from({ length: 16 }, (_, i) => i * 22.5);

/** Gold lotus rosette that frames each number, like a stamped seal. */
function Rosette() {
  return (
    <svg viewBox="-50 -50 100 100" aria-hidden="true" className="countdown__rosette">
      <circle r="44" fill="none" stroke="#bc9454" strokeWidth="1" />
      <circle r="40.5" fill="#fffaf0" stroke="#bc9454" strokeWidth="0.5" strokeDasharray="1.2 2" />
      {PETALS.map((a) => (
        <path key={a} transform={`rotate(${a})`} d="M0,-44 C3,-47 3,-50 0,-52 C-3,-50 -3,-47 0,-44Z" fill="#cfae6c" />
      ))}
    </svg>
  );
}

/** Live countdown to 13 Dec 2026, 18:00 IST, independent of guest timezone. */
export default function Countdown() {
  const now = useSyncExternalStore(subscribe, getNowSeconds, getServerSnapshot);

  if (now !== null && TARGET - now * 1000 <= 0) {
    return (
      <p className="display text-[clamp(1.3rem,6cqi,1.6rem)] italic text-maroon">
        The celebration has begun — thank you for your blessings.
      </p>
    );
  }

  const remaining = now === null ? null : Math.max(0, Math.floor((TARGET - now * 1000) / 1000));
  const parts: [string, string][] = [
    ["Days", remaining === null ? "–" : String(Math.floor(remaining / 86400))],
    ["Hours", remaining === null ? "–" : pad(Math.floor((remaining % 86400) / 3600))],
    ["Minutes", remaining === null ? "–" : pad(Math.floor((remaining % 3600) / 60))],
    ["Seconds", remaining === null ? "–" : pad(remaining % 60)],
  ];

  return (
    <div role="timer" aria-label="Time remaining until the wedding" className="countdown">
      {parts.map(([label, value]) => (
        <div key={label} className="countdown__cell">
          <div className="countdown__seal">
            <Rosette />
            <span className="countdown__value">{value}</span>
          </div>
          <span className="countdown__label">{label}</span>
        </div>
      ))}
    </div>
  );
}
