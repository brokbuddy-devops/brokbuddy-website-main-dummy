
"use client";

export function AnimatedAnalyticsIcon() {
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
        className="animated-analytics-icon"
      >
        <rect x="3" y="12" width="4" height="8" rx="1" className="bar bar-1" />
        <rect x="10" y="8" width="4" height="12" rx="1" className="bar bar-2" />
        <rect x="17" y="4" width="4" height="16" rx="1" className="bar bar-3" />
      </svg>
      <style jsx>{`
        .animated-analytics-icon {
          transition: transform 0.3s ease;
        }
        .animated-analytics-icon:hover {
          transform: scale(1.1);
        }
        .animated-analytics-icon .bar {
          stroke: hsl(var(--foreground));
          fill: hsl(var(--foreground));
          transition: stroke 0.3s ease, fill 0.3s ease;
          animation: dance 2s infinite ease-in-out;
        }
        .animated-analytics-icon:hover .bar {
          stroke: hsl(var(--accent));
          fill: hsl(var(--accent));
        }
        .animated-analytics-icon .bar-1 {
          animation-delay: 0s;
        }
        .animated-analytics-icon .bar-2 {
          animation-delay: 0.2s;
        }
        .animated-analytics-icon .bar-3 {
          animation-delay: 0.4s;
        }

        @keyframes dance {
          0%, 100% {
            transform: scaleY(1);
            transform-origin: bottom;
          }
          50% {
            transform: scaleY(0.5);
            transform-origin: bottom;
          }
        }
      `}</style>
    </>
  );
}
