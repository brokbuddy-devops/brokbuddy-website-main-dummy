
"use client";

import React, { createContext, useContext, useState, ReactNode, useEffect, useCallback } from 'react';
import { gsap } from 'gsap';
import { ScrollToPlugin } from 'gsap/ScrollToPlugin';

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollToPlugin);
}

type FlightPhase = 'idle' | 'calibrating' | 'transit' | 'arrived';

interface NavigationContextType {
  isActive: boolean;
  flightPhase: FlightPhase;
  targetId: string | null;
  launchMission: (targetId: string) => void;
  dismiss: () => void;
}

const NavigationContext = createContext<NavigationContextType | undefined>(undefined);

export const useNavigation = () => {
  const context = useContext(NavigationContext);
  if (!context) {
    throw new Error('useNavigation must be used within a NavigationProvider');
  }
  return context;
};

interface NavigationProviderProps {
  children: ReactNode;
}

export const NavigationProvider: React.FC<NavigationProviderProps> = ({ children }) => {
  const [isActive, setIsActive] = useState(false);
  const [flightPhase, setFlightPhase] = useState<FlightPhase>('idle');
  const [targetId, setTargetId] = useState<string | null>(null);

  const launchMission = useCallback((target: string) => {
    const targetElement = document.querySelector(target);
    if (!targetElement) {
        console.warn(`Navigation target "${target}" not found.`);
        return;
    }

    const targetRect = targetElement.getBoundingClientRect();
    const isTargetVisible = targetRect.top >= 0 && targetRect.bottom <= window.innerHeight;

    setTargetId(target);
    setIsActive(true);

    if (isTargetVisible) {
        setFlightPhase('arrived');
    } else {
        setFlightPhase('calibrating');
        setTimeout(() => {
            setFlightPhase('transit');
        }, 500); // Calibration time
    }
  }, []);

  const dismiss = useCallback(() => {
    setIsActive(false);
    setTimeout(() => {
        setFlightPhase('idle');
        setTargetId(null);
    }, 500); // Allow for exit animation
  }, []);

  useEffect(() => {
    if (flightPhase !== 'transit' || !targetId) return;

    const observer = new IntersectionObserver(
        (entries) => {
            if (entries[0].isIntersecting) {
                setFlightPhase('arrived');
                observer.disconnect();
            }
        },
        { threshold: 0.5 } // Trigger when 50% of the target is visible
    );

    const targetElement = document.querySelector(targetId);
    if (targetElement) {
        observer.observe(targetElement);
    }

    return () => observer.disconnect();
  }, [flightPhase, targetId]);

  const value = {
    isActive,
    flightPhase,
    targetId,
    launchMission,
    dismiss,
  };

  return (
    <NavigationContext.Provider value={value}>
      {children}
    </NavigationContext.Provider>
  );
};
