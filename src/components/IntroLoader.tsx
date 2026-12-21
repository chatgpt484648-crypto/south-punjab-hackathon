"use client";

import { useEffect, useState } from "react";
import { event } from "@/config/event";

const HOLD_MS = 2450;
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

      <svg viewBox="0 0 1000 560" className="intro-scene" role="presentation">
        <defs>
          <linearGradient id="pilBody" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#241748" />
            <stop offset="42%" stopColor="#150e30" />
            <stop offset="100%" stopColor="#0d0921" />
          </linearGradient>
          <linearGradient id="pilEdge" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#8a6bff" stopOpacity="0.9" />
            <stop offset="55%" stopColor="#5b3ecb" stopOpacity="0.35" />
            <stop offset="100%" stopColor="#8a6bff" stopOpacity="0.05" />
          </linearGradient>
          <radialGradient id="floorGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#ffd93d" stopOpacity="0.55" />
            <stop offset="55%" stopColor="#b98bff" stopOpacity="0.18" />
            <stop offset="100%" stopColor="#b98bff" stopOpacity="0" />
          </radialGradient>
          <radialGradient id="logoHalo" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#ffd93d" stopOpacity="0.35" />
            <stop offset="100%" stopColor="#ffd93d" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="hoodie" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#3b2a72" />
            <stop offset="100%" stopColor="#191036" />
          </linearGradient>
          <filter id="softBlur" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="1.6" />
          </filter>
        </defs>

        {/* city silhouette that fades in behind the logo */}
        <g className="intro-city">
          <path
            d="M0 486h120v-58h44v58h58V352h70v134h58v-92h54v92h64V300h72v186h62v-70h58v70h66V330h74v156h58v-48h62v48h60v-20h60v20z"
            fill="#241a4e"
            opacity="0.9"
          />
          <rect x="404" y="188" width="26" height="112" fill="#241a4e" />
          <path d="M417 150l34 38h-68z" fill="#241a4e" />
          <circle cx="417" cy="196" r="15" fill="#241748" />
        </g>

        {/* glowing platform */}
        <ellipse className="intro-platform" cx="520" cy="490" rx="268" ry="34" fill="url(#floorGlow)" />
        <ellipse cx="520" cy="486" rx="196" ry="20" fill="#ffd93d" opacity="0.08" />

        {/* revealed logo */}
        <g className="intro-logo">
          <ellipse className="intro-baseglow" cx="486" cy="430" rx="210" ry="46" fill="url(#floorGlow)" />
          <circle cx="470" cy="278" r="180" fill="url(#logoHalo)" />
          <g transform="translate(352 228) scale(1.1)">
            <path
              d="M24 4c-8.3 0-15 6.3-15 14.3 0 4.7 2.4 8.1 5.3 10.7 1.5 1.4 2.4 2.8 2.4 4.9v1.1h14.6v-1.1c0-2.1.9-3.5 2.4-4.9 2.9-2.6 5.3-6 5.3-10.7C39 10.3 32.3 4 24 4z"
              fill="#ffd93d"
            />
            <rect x="18.5" y="37.5" width="11" height="3.6" rx="1.8" fill="#ffd93d" />
            <rect x="20.5" y="42.6" width="7" height="3" rx="1.5" fill="#ffd93d" />
            <path
              d="M22.4 20.2 19 23.6l3.4 3.4M25.6 20.2 29 23.6l-3.4 3.4"
              stroke="#120c2b"
              strokeWidth="2.1"
              strokeLinecap="round"
              strokeLinejoin="round"
              fill="none"
            />
          </g>
          <text className="intro-wordmark" x="444" y="268">
            {event.brandFirst}
          </text>
          <text className="intro-wordmark" x="444" y="328">
            {event.brandSecond}
            <tspan fill="#ffd93d">.</tspan>
          </text>
        </g>

        {/* light streaks behind the pillar */}
        <g className="intro-streaks" filter="url(#softBlur)">
          <rect x="300" y="200" width="120" height="4" rx="2" fill="#8a6bff" opacity="0.7" />
          <rect x="240" y="268" width="180" height="3" rx="1.5" fill="#b98bff" opacity="0.5" />
          <rect x="330" y="336" width="140" height="3" rx="1.5" fill="#ffd93d" opacity="0.45" />
          <rect x="270" y="400" width="90" height="4" rx="2" fill="#8a6bff" opacity="0.4" />
        </g>

        {/* character in a hoodie, pushing */}
        <g className="intro-char" transform="translate(238 486)">
          <ellipse cx="6" cy="4" rx="58" ry="9" fill="#000" opacity="0.45" />
          <rect x="-24" y="-92" width="21" height="88" rx="10" fill="#1a1136" />
          <rect x="6" y="-92" width="21" height="88" rx="10" fill="#1a1136" />
          <rect x="-30" y="-12" width="32" height="13" rx="6.5" fill="#0f0a24" />
          <rect x="2" y="-12" width="32" height="13" rx="6.5" fill="#0f0a24" />
          <path d="M-40 -206c22-9 58-9 80 0l6 60c2 26 0 44-4 60H-42c-4-16-6-34-4-60z" fill="url(#hoodie)" />
          <path d="M-40 -206c22-9 58-9 80 0l3 26c-26-10-60-10-86 0z" fill="#4a3585" opacity="0.65" />
          <circle cx="4" cy="-232" r="27" fill="#1a1136" />
          <circle cx="8" cy="-230" r="19" fill="#e8b48d" />
          <path d="M-11 -240c5-10 20-13 30-6 5 4 7 9 7 13-9-6-25-8-37-7z" fill="#120c2b" />
          <path d="M-34 -196 Q -6 -180 14 -172" stroke="#8a6bff" strokeWidth="2" fill="none" opacity="0.5" />
          <path d="M34 -198 Q 74 -186 104 -170" stroke="url(#hoodie)" strokeWidth="21" strokeLinecap="round" fill="none" />
          <path d="M-30 -198 Q -52 -172 -46 -140" stroke="url(#hoodie)" strokeWidth="21" strokeLinecap="round" fill="none" />
          <circle cx="108" cy="-168" r="11" fill="#e8b48d" />
          <circle cx="-45" cy="-136" r="10" fill="#e8b48d" />
        </g>

        {/* the monolith that gets pushed away */}
        <g className="intro-pillar">
          <rect x="330" y="52" width="430" height="430" rx="16" fill="url(#pilBody)" />
          <rect x="330" y="52" width="430" height="430" rx="16" fill="none" stroke="#3a2a70" strokeWidth="1.5" />
          <rect x="332" y="56" width="6" height="422" rx="3" fill="url(#pilEdge)" />
          <rect x="352" y="76" width="386" height="382" rx="10" fill="none" stroke="#2a1c58" strokeWidth="1" opacity="0.7" />
          <rect x="330" y="52" width="430" height="26" rx="13" fill="#2a1c58" opacity="0.55" />
          <ellipse cx="545" cy="484" rx="215" ry="14" fill="#000" opacity="0.5" />
        </g>
      </svg>

      <p className="intro-tagline">Innovate • Build • Lead</p>
    </div>
  );
}
