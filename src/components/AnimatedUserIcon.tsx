
"use client";

export function AnimatedUserIcon({ className }: { className?: string }) {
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
        className={`animated-user-icon ${className}`}
      >
        <path d="M16 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" className="user-body" />
        <circle cx="12" cy="7" r="4" className="user-head" />
      </svg>
      <style jsx>{`
        .animated-user-icon .user-body {
          stroke: currentColor;
          transition: stroke 0.3s ease;
        }
        .animated-user-icon .user-head {
          stroke: currentColor;
          fill: transparent;
          transition: all 0.3s ease;
          animation: nod 1.5s ease-in-out infinite;
        }
        @keyframes nod {
          0%, 100% { transform: rotate(0deg) translateX(0); }
          50% { transform: rotate(10deg) translateX(2px); }
        }
      `}</style>
    </>
  );
}

