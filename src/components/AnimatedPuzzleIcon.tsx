
"use client";

export function AnimatedPuzzleIcon({ className }: { className?: string }) {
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
        className={`animated-puzzle-icon ${className}`}
      >
        <path d="M19.43,12.56a3.5,3.5,0,0,1,0-5.06,3.5,3.5,0,0,1,5.06,0l-1.06,1.06a2,2,0,0,0-2.83,0,2,2,0,0,0,0,2.83Z" transform="translate(-5.5 -5.5)" className="piece piece-1" />
        <path d="M12.56,19.43a3.5,3.5,0,0,1,5.06,0,3.5,3.5,0,0,1,0,5.06l-1.06-1.06a2,2,0,0,0-2.83,0,2,2,0,0,0,0-2.83Z" transform="translate(-5.5 -5.5)" className="piece piece-2" />
        <path d="M5.57,12.56a3.5,3.5,0,0,1,0-5.06,3.5,3.5,0,0,1,5.06,0l-1.06,1.06a2,2,0,0,0-2.83,0,2,2,0,0,0,0,2.83Z" transform="translate(-5.5 -5.5)" className="piece piece-3" />
        <path d="M12.56,5.57a3.5,3.5,0,0,1,5.06,0,3.5,3.5,0,0,1,0,5.06l-1.06-1.06a2,2,0,0,0-2.83,0,2,2,0,0,0,0-2.83Z" transform="translate(-5.5 -5.5)" className="piece piece-4" />
      </svg>
      <style jsx>{`
        .animated-puzzle-icon .piece {
          stroke: currentColor;
          fill: transparent;
          transition: all 0.3s ease;
        }
        .animated-puzzle-icon .piece-1 { animation: fit-1 2s ease-in-out infinite alternate; }
        .animated-puzzle-icon .piece-2 { animation: fit-2 2s ease-in-out infinite alternate; }
        .animated-puzzle-icon .piece-3 { animation: fit-3 2s ease-in-out infinite alternate; }
        .animated-puzzle-icon .piece-4 { animation: fit-4 2s ease-in-out infinite alternate; }

        @keyframes fit-1 {
          from { transform: translate(-3px, -3px) rotate(-15deg); }
          to { transform: translate(0, 0) rotate(0); }
        }
        @keyframes fit-2 {
          from { transform: translate(3px, 3px) rotate(15deg); }
          to { transform: translate(0, 0) rotate(0); }
        }
        @keyframes fit-3 {
          from { transform: translate(-3px, 3px) rotate(15deg); }
          to { transform: translate(0, 0) rotate(0); }
        }
        @keyframes fit-4 {
          from { transform: translate(3px, -3px) rotate(-15deg); }
          to { transform: translate(0, 0) rotate(0); }
        }
      `}</style>
    </>
  );
}

