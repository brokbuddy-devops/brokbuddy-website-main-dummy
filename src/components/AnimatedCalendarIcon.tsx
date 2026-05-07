
"use client";

export function AnimatedCalendarIcon() {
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
        className="animated-calendar-icon"
      >
        <rect width="18" height="18" x="3" y="4" rx="2" ry="2" className="main-rect" />
        <line x1="16" x2="16" y1="2" y2="6" className="tick" />
        <line x1="8" x2="8" y1="2" y2="6" className="tick" />
        <line x1="3" x2="21" y1="10" y2="10" className="divider" />
        <circle cx="12" cy="15" r="2" className="pulse-dot" />
      </svg>
      <style jsx>{`
        .animated-calendar-icon {
          transition: transform 0.3s ease;
        }
        .animated-calendar-icon:hover {
          transform: scale(1.1);
        }
        .animated-calendar-icon .main-rect {
          stroke: hsl(var(--foreground));
          transition: stroke 0.3s ease;
        }
        .animated-calendar-icon:hover .main-rect {
          stroke: hsl(var(--accent));
        }
        .animated-calendar-icon .tick,
        .animated-calendar-icon .divider {
          stroke: hsl(var(--foreground));
          transition: stroke 0.3s ease;
        }
        .animated-calendar-icon:hover .tick,
        .animated-calendar-icon:hover .divider {
          stroke: hsl(var(--accent));
        }
        .animated-calendar-icon .pulse-dot {
          fill: hsl(var(--accent));
          stroke: hsl(var(--accent));
          animation: pulse 2s infinite ease-in-out;
        }
        @keyframes pulse {
          0% {
            transform: scale(1);
            opacity: 1;
          }
          50% {
            transform: scale(1.3);
            opacity: 0.7;
          }
          100% {
            transform: scale(1);
            opacity: 1;
          }
        }
      `}</style>
    </>
  );
}
