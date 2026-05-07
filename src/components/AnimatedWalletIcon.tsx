
"use client";

export function AnimatedWalletIcon({ className }: { className?: string }) {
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
        className={`animated-wallet-icon ${className}`}
      >
        <path d="M20 12V8H6a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v4Z" className="wallet-body" />
        <path d="M4 6v12a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8" className="wallet-body" />
        <path d="M18 12a2 2 0 0 0-2 2c0 1.1.9 2 2 2h4v-4h-4z" className="coin" />
      </svg>
      <style jsx>{`
        .animated-wallet-icon .wallet-body {
          stroke: currentColor;
          transition: stroke 0.3s ease;
        }
        .animated-wallet-icon .coin {
          fill: currentColor;
          stroke: currentColor;
          transition: all 0.3s ease;
          animation: insert-coin 1.5s ease-in-out infinite;
        }
        @keyframes insert-coin {
          0% {
            transform: translateY(0) rotate(0deg);
          }
          50% {
            transform: translateY(-5px) rotate(180deg);
          }
          100% {
            transform: translateY(0) rotate(360deg);
          }
        }
      `}</style>
    </>
  );
}

