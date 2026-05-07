
"use client";

import { AnimatedCalendarIcon } from './AnimatedCalendarIcon';
import { AnimatedChatIcon } from './AnimatedChatIcon';
import { AnimatedMailIcon } from './AnimatedMailIcon';
import { AnimatedAnalyticsIcon } from './AnimatedAnalyticsIcon';
import { AnimatedChatbotIcon } from './AnimatedChatbotIcon';
import { AnimatedLocationIcon } from './AnimatedLocationIcon';

const icons = [
  { icon: <AnimatedChatbotIcon />, position: 'top-0 left-1/2 -translate-x-1/2' },
  { icon: <AnimatedChatIcon />, position: 'top-1/4 right-0 -translate-y-1/2' },
  { icon: <AnimatedLocationIcon />, position: 'bottom-1/4 right-0 translate-y-1/2' },
  { icon: <AnimatedAnalyticsIcon />, position: 'bottom-0 left-1/2 -translate-x-1/2' },
  { icon: <AnimatedMailIcon />, position: 'bottom-1/4 left-0 translate-y-1/2' },
  { icon: <AnimatedCalendarIcon />, position: 'top-1/4 left-0 -translate-y-1/2' },
];

export function EcosystemIntegration() {
  return (
    <div className="flex flex-col items-center justify-center w-full h-full">
        <div className="relative w-64 h-64 sm:w-72 sm:h-72 mx-auto">
          {/* Animated Connecting Lines */}
          {icons.map((_, index) => (
            <div key={index} className="absolute inset-0 z-0" style={{ transform: `rotate(${index * 60}deg)` }}>
              <div className="absolute top-0 left-1/2 w-px h-1/2 bg-border/50 origin-bottom">
                  <div className="absolute top-0 left-0 w-full h-full bg-accent animate-glow-line" style={{ animationDelay: `${index * 0.5}s` }}/>
              </div>
            </div>
          ))}

          {/* Central Logo */}
          <div className="absolute inset-0 flex items-center justify-center z-20">
            <div className="w-20 h-20 sm:w-24 sm:h-24 bg-card rounded-2xl flex items-center justify-center text-accent font-bold text-3xl shadow-lg border-2 border-border">
              iB
            </div>
          </div>
          
          {/* External App Icons */}
          <div className="absolute inset-0 z-20">
            {icons.map(({ icon, position }, index) => (
              <div
                key={index}
                className={`absolute w-12 h-12 sm:w-16 sm:h-16 flex items-center justify-center text-accent transition-all duration-300 ${position}`}
              >
                <div className="w-full h-full bg-card border-2 border-border rounded-2xl flex items-center justify-center cursor-pointer shadow-lg transition-all duration-300 hover:scale-110">
                  {icon}
                </div>
              </div>
            ))}
          </div>
        </div>
       <style jsx>{`
        .animate-glow-line {
          animation: glow-line 3s infinite ease-in-out;
        }

        @keyframes glow-line {
          0% { transform: scaleY(0); transform-origin: bottom; opacity: 0.5; }
          50% { transform: scaleY(1); transform-origin: bottom; opacity: 1; }
          51% { transform: scaleY(1); transform-origin: top; }
          100% { transform: scaleY(0); transform-origin: top; opacity: 0.5; }
        }
      `}</style>
    </div>
  );
}
