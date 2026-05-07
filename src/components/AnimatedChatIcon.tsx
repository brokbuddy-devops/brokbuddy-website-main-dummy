
"use client";

export function AnimatedChatIcon() {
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
        className="animated-chat-icon"
      >
        <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" className="main-bubble" />
        <circle cx="8" cy="10" r="1" className="dot dot-1" />
        <circle cx="12" cy="10" r="1" className="dot dot-2" />
        <circle cx="16" cy="10" r="1" className="dot dot-3" />
      </svg>
      <style jsx>{`
        .animated-chat-icon {
          transition: transform 0.3s ease;
        }
        .animated-chat-icon:hover {
          transform: scale(1.1);
        }
        .animated-chat-icon .main-bubble {
          stroke: hsl(var(--foreground));
          transition: stroke 0.3s ease;
        }
        .animated-chat-icon:hover .main-bubble {
          stroke: hsl(var(--accent));
        }
        .animated-chat-icon .dot {
          fill: hsl(var(--accent));
          opacity: 0;
          animation: typing 2.5s infinite;
        }
        .animated-chat-icon .dot-1 {
          animation-delay: 0s;
        }
        .animated-chat-icon .dot-2 {
          animation-delay: 0.3s;
        }
        .animated-chat-icon .dot-3 {
          animation-delay: 0.6s;
        }

        @keyframes typing {
          0% {
            opacity: 0;
            transform: translateY(2px) scale(0.8);
          }
          20% {
            opacity: 1;
            transform: translateY(0) scale(1);
          }
          80% {
            opacity: 1;
            transform: translateY(0) scale(1);
          }
          100% {
            opacity: 0;
            transform: translateY(2px) scale(0.8);
          }
        }
      `}</style>
    </>
  );
}
