
"use client";

export function AnimatedUserProfileIcon() {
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
        className="animated-user-icon"
      >
        <circle cx="12" cy="12" r="10" fill="white" className="frame" />
        <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" className="user-body" />
        <circle cx="12" cy="7" r="4" className="user-head" />
      </svg>
      <style jsx>{`
        .animated-user-icon {
          transition: transform 0.3s ease;
        }
        .animated-user-icon:hover {
          transform: scale(1.1);
        }
        .animated-user-icon .frame {
          stroke: hsl(var(--border));
        }
        .animated-user-icon .user-body {
          stroke: hsl(var(--foreground));
          transition: stroke 0.3s ease;
        }
        .animated-user-icon:hover .user-body {
          stroke: hsl(var(--accent));
        }
        .animated-user-icon .user-head {
          stroke: hsl(var(--foreground));
          fill: hsl(var(--background));
          transition: all 0.3s ease;
          transform-origin: center bottom;
        }
        .animated-user-icon:hover .user-head {
          stroke: hsl(var(--accent));
          fill: hsl(var(--accent) / 0.2);
          animation: nod 0.8s ease-in-out;
        }

        @keyframes nod {
          0% {
            transform: rotate(0deg);
          }
          50% {
            transform: rotate(5deg);
          }
          100% {
            transform: rotate(0deg);
          }
        }
      `}</style>
    </>
  );
}

