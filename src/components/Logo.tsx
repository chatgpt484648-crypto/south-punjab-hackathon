export function Logo({ className = "", light = false }: { className?: string; light?: boolean }) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <svg viewBox="0 0 64 64" className="h-9 w-9 shrink-0" aria-hidden="true">
        <rect width="64" height="64" rx="14" fill={light ? "#d9b45b" : "#0a3a2a"} />
        <path d="M40 16a16 16 0 1 0 0 32 18 18 0 0 1 0-32z" fill={light ? "#0a3a2a" : "#d9b45b"} />
        <circle cx="46" cy="24" r="3.4" fill={light ? "#0a3a2a" : "#d9b45b"} />
      </svg>
      <span className="leading-tight">
        <span className={`block font-display text-[15px] font-semibold ${light ? "text-cream" : "text-ink"}`}>
          South Punjab
        </span>
        <span className={`block text-[10px] font-semibold uppercase tracking-[0.3em] ${light ? "text-gold" : "text-forest"}`}>
          Hackathon
        </span>
      </span>
    </span>
  );
}
