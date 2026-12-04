import React from "react";

interface BrandLogoProps {
  className?: string;
  showSubtext?: boolean;
  compact?: boolean;
}

export function BrandLogo({
  className = "",
  showSubtext = false,
  compact = false,
}: BrandLogoProps) {
  return (
    <div className={`inline-flex items-center gap-3 select-none ${className}`}>
      <svg
        width={compact ? 34 : 40}
        height={compact ? 34 : 40}
        viewBox="0 0 44 44"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <defs>
          <linearGradient
            id="brand-blue-grad"
            x1="6"
            y1="6"
            x2="38"
            y2="38"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0%" stopColor="#38BDF8" />
            <stop offset="100%" stopColor="#1D6FE8" />
          </linearGradient>
        </defs>

        {/* Outer technical frame */}
        <rect
          x="1.5"
          y="1.5"
          width="41"
          height="41"
          rx="10"
          fill="#091220"
          stroke="rgba(56, 189, 248, 0.28)"
          strokeWidth="1.2"
        />

        {/* Rotor corner arcs */}
        <circle
          cx="11"
          cy="11"
          r="4.2"
          stroke="#38BDF8"
          strokeWidth="1.25"
          strokeOpacity="0.65"
          strokeDasharray="6 3"
        />
        <circle
          cx="33"
          cy="11"
          r="4.2"
          stroke="#38BDF8"
          strokeWidth="1.25"
          strokeOpacity="0.65"
          strokeDasharray="6 3"
        />
        <circle
          cx="11"
          cy="33"
          r="4.2"
          stroke="#38BDF8"
          strokeWidth="1.25"
          strokeOpacity="0.65"
          strokeDasharray="6 3"
        />
        <circle
          cx="33"
          cy="33"
          r="4.2"
          stroke="#38BDF8"
          strokeWidth="1.25"
          strokeOpacity="0.65"
          strokeDasharray="6 3"
        />

        {/* Quadcopter airframe */}
        <path
          d="M11 11L33 33M33 11L11 33"
          stroke="url(#brand-blue-grad)"
          strokeWidth="2.6"
          strokeLinecap="round"
        />

        {/* Central RTK core */}
        <polygon
          points="22,16.5 27.5,22 22,27.5 16.5,22"
          fill="#050911"
          stroke="#38BDF8"
          strokeWidth="1.6"
        />
        <circle cx="22" cy="22" r="2" fill="#38BDF8" />
      </svg>

      <div className="flex flex-col leading-none">
        <div
          className={`flex items-baseline whitespace-nowrap tracking-[-0.03em] font-display font-bold ${
            compact ? "text-base sm:text-lg" : "text-lg sm:text-xl"
          }`}
        >
          <span className="text-[#F2F6FA]">Drone</span>
          <span className="text-[#38BDF8]">Pulverização</span>
        </div>
        {showSubtext ? (
          <span className="mt-1 font-mono text-[9.5px] uppercase tracking-[0.22em] text-[#8DA2BC]">
            Soluções Agropecuárias
          </span>
        ) : null}
      </div>
    </div>
  );
}
