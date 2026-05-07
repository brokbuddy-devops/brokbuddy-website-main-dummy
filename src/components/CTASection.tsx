
"use client";

import React, { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { Meteors } from './ui/meteors';
import { useNavigation } from '@/context/NavigationContext';
import { Button } from './ui/button';
import Link from 'next/link';

export function CTASection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [opacity, setOpacity] = useState(0);

  const { launchMission } = useNavigation();

  const handleScrollClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    launchMission('#pricing');
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!sectionRef.current) return;

    const rect = sectionRef.current.getBoundingClientRect();
    setPosition({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
  };

  const handleMouseEnter = () => setOpacity(1);
  const handleMouseLeave = () => setOpacity(0);

  return (
    <section
      ref={sectionRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      className="relative w-full py-32 overflow-hidden bg-background flex items-center justify-center"
    >
      {/* Spotlight Effect */}
      <div
        className="pointer-events-none absolute -inset-px transition-opacity duration-300"
        style={{
          opacity,
          background: `radial-gradient(600px circle at ${position.x}px ${position.y}px, rgba(var(--primary-rgb), 0.12), transparent 40%)`,
        }}
      />

      {/* Background Grid Pattern (Optional Texture) */}
      <div className="absolute inset-0 [mask-image:radial-gradient(ellipse_at_center,transparent_20%,black)] pointer-events-none">
        <div
          className="absolute inset-0 opacity-[0.03] brightness-150 contrast-150"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
          }}
        ></div>
      </div>

      <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl md:text-6xl font-bold text-foreground mb-6 tracking-tight">
            Ready to <span className="hero-gradient-text">Scale</span> Your Business?
          </h2>

          <p className="text-lg md:text-xl text-muted-foreground mb-10 max-w-2xl mx-auto leading-relaxed">
            Join the real estate professionals who are saving hours every week and closing more deals with BrokBuddy.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button size="lg" className="w-full rounded-full border-2 border-primary bg-primary px-8 text-lg font-medium text-white hover:bg-accent hover:border-accent sm:w-auto relative overflow-hidden group hover:shadow-[0px_10px_30px_-12px_hsl(var(--primary)/0.55)]" onClick={handleScrollClick}>
              <span className="relative z-10">Book a Free Demo</span>
            </Button>
            <Button size="lg" variant="outline" className="w-full rounded-full border-2 border-foreground bg-transparent px-8 text-lg font-medium text-foreground hover:bg-foreground hover:text-background sm:w-auto hover:shadow-[0px_7px_0px_0px_var(--foreground)] dark:hover:shadow-[0px_7px_0px_0px_hsl(var(--foreground))]" >
              <Link href="/brochure">
                View Brochure
              </Link>
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
