
"use client";

export function AnimatedZapIcon({ className }: { className?: string }) {
  return (
    <>
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="32"
        height="32"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className={`animated-zap-icon ${className}`}
      >
        <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" className="zap" />
      </svg>
      <style jsx>{`
        .animated-zap-icon .zap {
          stroke: currentColor;
          fill: transparent;
          transition: all 0.3s ease;
          animation: flicker 0.5s infinite alternate;
        }
        @keyframes flicker {
          0% { opacity: 1; transform: scale(1); fill: color-mix(in srgb, currentColor 12%, transparent); }
          50% { opacity: 0.8; transform: scale(1.05); fill: color-mix(in srgb, currentColor 28%, transparent); }
          100% { opacity: 1; transform: scale(1); fill: color-mix(in srgb, currentColor 12%, transparent); }
        }
      `}</style>
    </>
  );
}

