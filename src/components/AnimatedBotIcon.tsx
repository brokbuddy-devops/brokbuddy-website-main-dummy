
"use client";

export function AnimatedBotIcon() {
  return (
    <>
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="20"
        height="20"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="animated-bot-icon"
      >
        <rect x="4" y="8" width="16" height="12" rx="2" ry="2" className="bot-body" />
        <circle cx="9" cy="14" r="1" className="eye" />
        <circle cx="15" cy="14" r="1" className="eye" />
        <path d="M12 8V6" className="antenna-line" />
        <circle cx="12" cy="4" r="2" className="antenna-top" />
      </svg>
      <style jsx>{`
        .animated-bot-icon {
          transition: transform 0.3s ease;
          stroke: hsl(var(--primary));
        }
        .animated-bot-icon .bot-body,
        .animated-bot-icon .antenna-line,
        .animated-bot-icon .eye {
           transition: stroke 0.3s ease;
        }
        .animated-bot-icon:hover .bot-body,
        .animated-bot-icon:hover .antenna-line,
        .animated-bot-icon:hover .eye {
          stroke: hsl(var(--accent));
        }
        .animated-bot-icon .antenna-top {
          fill: hsl(var(--primary));
          stroke: hsl(var(--primary));
          animation: pulse 2.5s infinite cubic-bezier(0.4, 0, 0.6, 1);
        }
        .animated-bot-icon:hover .antenna-top {
          fill: hsl(var(--accent));
          stroke: hsl(var(--accent));
        }
        @keyframes pulse {
          0%, 100% {
            transform: scale(1);
            opacity: 1;
          }
          50% {
            transform: scale(1.4);
            opacity: 0.7;
          }
        }
      `}</style>
    </>
  );
}

