"use client";

import { useEffect, useState } from "react";
import { event } from "@/config/event";

const HOLD_MS = 1550;
const OUT_MS = 450;

export function IntroLoader() {
  const [phase, setPhase] = useState<"idle" | "playing" | "leaving" | "done">("idle");

  useEffect(() => {
    const reduce = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      setPhase("done");
      return;
    }

    document.documentElement.classList.add("intro-pending");
    document.body.style.overflow = "hidden";
    setPhase("playing");

    const leave = window.setTimeout(() => setPhase("leaving"), HOLD_MS);
    const finish = window.setTimeout(() => {
      setPhase("done");
      document.documentElement.classList.remove("intro-pending");
      document.documentElement.classList.add("intro-done");
      document.body.style.overflow = "";
    }, HOLD_MS + OUT_MS);

    return () => {
      window.clearTimeout(leave);
      window.clearTimeout(finish);
      document.documentElement.classList.remove("intro-pending");
      document.body.style.overflow = "";
    };
  }, []);

  if (phase === "done" || phase === "idle") return null;

  return (
    <div aria-hidden="true" className={`intro-overlay ${phase === "leaving" ? "is-leaving" : ""}`}>
      <div className="intro-glow" />

      <svg viewBox="0 0 1000 420" className="intro-scene" role="presentation">
        <defs>
          <linearGradient id="introBody" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#7c5cff" />
            <stop offset="100%" stopColor="#452a9e" />
          </linearGradient>
          <linearGradient id="introArmGrad" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#8a6bff" />
            <stop offset="100%" stopColor="#5535c4" />
          </linearGradient>
          <radialGradient id="introHalo" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#d9b45b" stopOpacity="0.3" />
            <stop offset="100%" stopColor="#d9b45b" stopOpacity="0" />
          </radialGradient>
        </defs>

        <ellipse cx="500" cy="386" rx="130" ry="14" fill="#000" opacity="0.35" />
        <circle cx="500" cy="210" r="210" fill="url(#introHalo)" />

        {/* character body (stays still while the wordmark is pulled) */}
        <g className="intro-body">
          <rect x="476" y="272" width="20" height="98" rx="10" fill="#2a1b5e" />
          <rect x="506" y="272" width="20" height="98" rx="10" fill="#2a1b5e" />
          <rect x="466" y="362" width="36" height="16" rx="8" fill="#1c1240" />
          <rect x="504" y="362" width="36" height="16" rx="8" fill="#1c1240" />
          <rect x="464" y="158" width="72" height="126" rx="32" fill="url(#introBody)" />
          <rect x="491" y="140" width="18" height="22" rx="8" fill="#e8b48d" />
          <circle cx="500" cy="116" r="37" fill="#f0c49b" />
          <path d="M463 112c0-22 17-38 37-38s37 16 37 38c-8-10-20-15-37-15s-29 5-37 15z" fill="#191033" />
          <circle cx="486" cy="117" r="3.6" fill="#191033" />
          <circle cx="514" cy="117" r="3.6" fill="#191033" />
          <path d="M490 132c5 5 15 5 20 0" stroke="#191033" strokeWidth="3" strokeLinecap="round" fill="none" />
        </g>

        {/* the wordmark + arms + hands all stretch together */}
        <g className="intro-pull">
          <path d="M468 152 Q 300 96 158 176" stroke="url(#introArmGrad)" strokeWidth="22" strokeLinecap="round" fill="none" />
          <path d="M532 152 Q 700 96 842 176" stroke="url(#introArmGrad)" strokeWidth="22" strokeLinecap="round" fill="none" />
          <circle cx="152" cy="184" r="16" fill="#f0c49b" />
          <circle cx="848" cy="184" r="16" fill="#f0c49b" />
          <text
            x="500"
            y="190"
            textAnchor="middle"
            dominantBaseline="middle"
            textLength="660"
            lengthAdjust="spacingAndGlyphs"
            className="intro-wordmark"
          >
            <tspan>{event.brandFirst} {event.brandSecond}</tspan>
            <tspan fill="#ffd93d">.</tspan>
          </text>
        </g>
      </svg>

      <p className="intro-tagline">{event.tagline}</p>
    </div>
  );
}
