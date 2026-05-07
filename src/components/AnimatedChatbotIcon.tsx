
"use client";

export function AnimatedChatbotIcon() {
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
        className="animated-chatbot-icon"
      >
        <rect x="4" y="8" width="16" height="12" rx="2" ry="2" className="bot-body" />
        <circle cx="9" cy="14" r="1" className="eye" />
        <circle cx="15" cy="14" r="1" className="eye" />
        <path d="M12 8V6" className="antenna-line" />
        <circle cx="12" cy="4" r="2" className="antenna-top" />
      </svg>
      <style jsx>{`
        .animated-chatbot-icon {
          transition: transform 0.3s ease;
        }
        .animated-chatbot-icon:hover {
          transform: scale(1.1) rotate(5deg);
        }
        .animated-chatbot-icon .bot-body,
        .animated-chatbot-icon .antenna-line,
        .animated-chatbot-icon .eye {
          stroke: hsl(var(--foreground));
          transition: stroke 0.3s ease;
        }
        .animated-chatbot-icon:hover .bot-body,
        .animated-chatbot-icon:hover .antenna-line,
        .animated-chatbot-icon:hover .eye {
          stroke: hsl(var(--accent));
        }
        .animated-chatbot-icon .antenna-top {
          fill: hsl(var(--accent));
          stroke: hsl(var(--accent));
          animation: pulse 2.5s infinite cubic-bezier(0.4, 0, 0.6, 1);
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
