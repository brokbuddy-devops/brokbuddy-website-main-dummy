
"use client";

export function AnimatedLocationIcon() {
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
        className="animated-location-icon"
      >
        <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" className="pin" />
        <circle cx="12" cy="10" r="3" className="pin-dot" />
      </svg>
      <style jsx>{`
        .animated-location-icon {
          transition: transform 0.3s ease;
        }
        .animated-location-icon:hover {
          animation: bounce 1s ease-in-out;
        }
        .animated-location-icon .pin {
          stroke: hsl(var(--foreground));
          transition: stroke 0.3s ease;
        }
        .animated-location-icon:hover .pin {
          stroke: hsl(var(--accent));
        }
        .animated-location-icon .pin-dot {
          fill: hsl(var(--accent));
          stroke: hsl(var(--accent));
          transition: fill 0.3s ease, stroke 0.3s ease;
        }

        @keyframes bounce {
          0%, 20%, 50%, 80%, 100% {
            transform: translateY(0);
          }
          40% {
            transform: translateY(-8px);
          }
          60% {
            transform: translateY(-4px);
          }
        }
      `}</style>
    </>
  );
}
