export function BulbMark({ size = 30, className = "" }: { size?: number; className?: string }) {
  return (
    <span
      className={`relative inline-flex items-center justify-center text-highlight ${className}`}
      style={{ width: size, height: size }}
      aria-hidden="true"
    >
      <svg viewBox="0 0 48 48" width={size} height={size}>
        <path
          d="M24 4c-8.3 0-15 6.3-15 14.3 0 4.7 2.4 8.1 5.3 10.7 1.5 1.4 2.4 2.8 2.4 4.9v1.1h14.6v-1.1c0-2.1.9-3.5 2.4-4.9 2.9-2.6 5.3-6 5.3-10.7C39 10.3 32.3 4 24 4z"
          fill="currentColor"
        />
        <rect x="18.5" y="37.5" width="11" height="3.6" rx="1.8" fill="currentColor" />
        <rect x="20.5" y="42.6" width="7" height="3" rx="1.5" fill="currentColor" />
        <path
          d="M22.4 20.2 19 23.6l3.4 3.4M25.6 20.2 29 23.6l-3.4 3.4"
          stroke="#120c2b"
          strokeWidth="2.1"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
        />
      </svg>
    </span>
  );
}

export function Logo({ light = false, size = 30 }: { light?: boolean; size?: number }) {
  return (
    <span className="inline-flex items-center gap-2.5">
      <BulbMark size={size} />
      <span className={`font-heading text-[15px] font-extrabold leading-[1.1] tracking-tight ${light ? "text-white" : "text-ink"}`}>
        {eventNameFirst}
        <span className="block">
          {eventNameSecond}
          <span className="text-highlight">.</span>
        </span>
      </span>
    </span>
  );
}

const eventNameFirst = "Muzaffargarh";
const eventNameSecond = "Hackathon";
