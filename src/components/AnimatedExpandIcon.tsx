
"use client";

export function AnimatedExpandIcon({ className }: { className?: string }) {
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
        className={`animated-expand-icon ${className}`}
      >
        <path d="m21 21-6-6m6 6v-4.5m0 4.5h-4.5" className="arrow arrow-bottom-right" />
        <path d="M3 3l6 6m-6-6v4.5m0-4.5h4.5" className="arrow arrow-top-left" />
      </svg>
      <style jsx>{`
        .animated-expand-icon .arrow {
          stroke: currentColor;
          transition: stroke 0.3s ease;
        }
        .animated-expand-icon .arrow-top-left {
          animation: expand-top-left 1.5s ease-in-out infinite alternate;
        }
        .animated-expand-icon .arrow-bottom-right {
          animation: expand-bottom-right 1.5s ease-in-out infinite alternate;
        }
        @keyframes expand-top-left {
          from { transform: translate(0, 0); }
          to { transform: translate(-4px, -4px); }
        }
        @keyframes expand-bottom-right {
          from { transform: translate(0, 0); }
          to { transform: translate(4px, 4px); }
        }
      `}</style>
    </>
  );
}
