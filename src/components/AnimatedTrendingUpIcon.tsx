
"use client";

export function AnimatedTrendingUpIcon({ className }: { className?: string }) {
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
        className={`animated-trending-up-icon ${className}`}
      >
        <polyline points="23 6 13.5 15.5 8.5 10.5 1 18" className="line" />
        <polyline points="17 6 23 6 23 12" className="arrow" />
      </svg>
      <style jsx>{`
        .animated-trending-up-icon .line,
        .animated-trending-up-icon .arrow {
          stroke: currentColor;
          transition: stroke 0.3s ease;
        }
        .animated-trending-up-icon .line {
          animation: dash 1.5s ease-in-out infinite alternate;
        }
        .animated-trending-up-icon .arrow {
          animation: pop 1.5s ease-in-out infinite alternate;
          transform-origin: center;
        }

        @keyframes dash {
          from {
            stroke-dasharray: 50;
            stroke-dashoffset: 50;
          }
          to {
            stroke-dashoffset: 0;
          }
        }
        @keyframes pop {
          0%, 25% {
            transform: scale(0.5);
            opacity: 0;
          }
          50%, 100% {
            transform: scale(1);
            opacity: 1;
          }
        }
      `}</style>
    </>
  );
}

