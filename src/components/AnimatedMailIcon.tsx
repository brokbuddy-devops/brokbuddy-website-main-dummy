
"use client";

export function AnimatedMailIcon() {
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
        className="animated-mail-icon"
      >
        <rect x="2" y="5" width="20" height="14" rx="2" className="envelope-body" />
        <path d="M2 7l10 7 10-7" className="envelope-flap" />
        <path d="M22 7l-8.5 6L2 7" className="envelope-crease" />
      </svg>
      <style jsx>{`
        .animated-mail-icon {
          transition: transform 0.3s ease;
        }
        .animated-mail-icon:hover {
          transform: scale(1.1);
        }
        .animated-mail-icon .envelope-body,
        .animated-mail-icon .envelope-crease {
          stroke: hsl(var(--foreground));
          transition: stroke 0.3s ease;
        }
        .animated-mail-icon:hover .envelope-body,
        .animated-mail-icon:hover .envelope-crease {
          stroke: hsl(var(--accent));
        }
        .animated-mail-icon .envelope-flap {
          stroke: hsl(var(--foreground));
          transform-origin: center top;
          transition: transform 0.4s cubic-bezier(0.22, 1, 0.36, 1), stroke 0.3s ease;
        }
        .animated-mail-icon:hover .envelope-flap {
          transform: translateY(-4px) scaleY(0.6);
          stroke: hsl(var(--accent));
        }
      `}</style>
    </>
  );
}
