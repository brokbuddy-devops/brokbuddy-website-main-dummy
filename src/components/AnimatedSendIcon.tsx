
"use client";

import { cn } from '@/lib/utils';
import { Button } from './ui/button';

export function AnimatedSendIcon() {

  return (
    <>
      <Button
        size="icon"
        className="h-8 w-8 rounded-full bg-accent hover:bg-accent/90 group"
        aria-label="Send Message"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className='animated-send-icon'
        >
          <path d="M22 2L11 13" className="tail" />
          <path d="M22 2L15 22L11 13L2 9L22 2Z" className="plane" />
        </svg>
      </Button>
      <style jsx>{`
        .animated-send-icon {
          transform-origin: center center;
        }
        .animated-send-icon .plane {
          transition: transform 0.2s ease-out;
        }
        .group:hover .animated-send-icon .plane {
          animation: send-plane 1.2s cubic-bezier(0.55, 0.055, 0.675, 0.19);
        }
        .group:hover .animated-send-icon .tail {
          animation: send-tail 1.2s cubic-bezier(0.55, 0.055, 0.675, 0.19);
          stroke-dasharray: 1000;
          stroke-dashoffset: 1000;
        }

        @keyframes send-plane {
          0% {
            transform: translate(0, 0) rotate(0deg);
            opacity: 1;
          }
          20% {
            transform: translate(-3px, 3px) rotate(-10deg);
          }
          100% {
            transform: translate(40px, -40px) rotate(60deg);
            opacity: 0;
          }
        }

        @keyframes send-tail {
          0% {
            stroke-dashoffset: 1000;
            opacity: 1;
          }
          50% {
            stroke-dashoffset: 0;
            opacity: 1;
          }
          100% {
            stroke-dashoffset: 0;
            opacity: 0;
          }
        }
      `}</style>
    </>
  );
}
