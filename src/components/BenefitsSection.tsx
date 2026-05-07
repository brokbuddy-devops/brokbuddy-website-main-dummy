"use client";

import React, { useRef } from 'react';
import { motion, useScroll, useTransform, useSpring } from 'framer-motion';
import { AnimatedTrendingUpIcon } from './AnimatedTrendingUpIcon';
import { AnimatedWalletIcon } from './AnimatedWalletIcon';
import { AnimatedUserIcon } from './AnimatedUserIcon';
import { AnimatedExpandIcon } from './AnimatedExpandIcon';
import { AnimatedZapIcon } from './AnimatedZapIcon';
import { AppWindowMac } from './AppWindowMac';
import { cn } from '@/lib/utils';

const benefits = [
  {
    title: "Save 10+ Hours/Week",
    description: "Automate repetitive tasks like property descriptions and follow-ups. Focus on closing deals while AI handles the paperwork.",
    icon: AnimatedTrendingUpIcon,
    color: "from-primary/18 to-primary/5",
    accent: "text-primary",
  },
  {
    title: "Reduce Lead Cost by 40%",
    description: "Optimize your marketing spend with intelligent lead scoring and automated nurturing that maximizes every dollar spent.",
    icon: AnimatedWalletIcon,
    color: "from-accent/20 to-accent/5",
    accent: "text-accent",
  },
  {
    title: "3x Faster Conversions",
    description: "Engage leads instantly with 24/7 AI chatbots and personalized property recommendations tailored to their unique needs.",
    icon: AnimatedUserIcon,
    color: "from-primary/12 via-accent/14 to-primary/5",
    accent: "text-primary",
  },
  {
    title: "Scale Without More Staff",
    description: "Manage growing teams and increased listing volumes effortlessly with our robust infrastructure and team permission systems.",
    icon: AnimatedExpandIcon,
    color: "from-accent/12 to-primary/8",
    accent: "text-accent",
  },
  {
    title: "Data-Driven Revenue",
    description: "Make smarter decisions with real-time funnel analysis and scannable performance reports that reveal your true growth drivers.",
    icon: AnimatedZapIcon,
    color: "from-primary/12 to-accent/12",
    accent: "text-primary",
  },
  {
    title: "Future-Proof Operations",
    description: "Stay ahead of the competition with a flexible platform that adapts to market changes and evolving real estate trends.",
    icon: AppWindowMac,
    color: "from-accent/18 to-primary/4",
    accent: "text-accent",
  },
];

import { MobileBenefitsSection } from './MobileBenefitsSection';

export function BenefitsSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  return (
    <>
      {/* Mobile Version - Marquee */}
      <MobileBenefitsSection />

      {/* Desktop Version - Scroll Animation */}
      <section
        ref={containerRef}
        className="relative bg-white dark:bg-background min-h-[600vh] transition-colors duration-500 hidden lg:block"
      >
        {/* Background Decorative Elements - Theme Aware */}
        <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
          <div className="absolute top-1/4 -left-1/4 w-[50%] h-[50%] bg-primary/5 dark:bg-primary/10 rounded-full blur-[120px]" />
          <div className="absolute bottom-1/4 -right-1/4 w-[50%] h-[50%] bg-accent/5 dark:bg-accent/10 rounded-full blur-[120px]" />
        </div>

        <div className="sticky top-0 h-screen w-full flex flex-col lg:flex-row items-center overflow-hidden">
          {/* Left Side: Headline */}
          <div className="w-full lg:w-1/2 h-1/2 lg:h-full flex flex-col justify-center px-8 lg:px-24 z-20">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <span className="text-primary font-bold uppercase tracking-widest text-sm mb-4 block">
                The Advantage
              </span>
              <h2 className="text-4xl md:text-6xl font-bold text-slate-900 dark:text-white mb-6 leading-tight font-heading">
                Why Leaders <br />
                <span className="hero-gradient-text">
                  Choose BrokBuddy
                </span>
              </h2>
            </motion.div>
          </div>

          {/* Right Side: Animated Cards */}
          <div className="w-full lg:w-1/2 h-1/2 lg:h-full relative flex items-center justify-center px-4 lg:px-0">
            <div className="relative w-full max-w-xl h-[300px] lg:h-[400px] flex items-center justify-center">
              {benefits.map((benefit, index) => (
                <BenefitCard
                  key={index}
                  benefit={benefit}
                  index={index}
                  total={benefits.length}
                  progress={scrollYProgress}
                />
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

function BenefitCard({
  benefit,
  index,
  total,
  progress
}: {
  benefit: any;
  index: number;
  total: number;
  progress: any;
}) {
  const step = 1 / total;
  const start = index * step;
  const end = (index + 1) * step;

  // Animation values
  const opacity = useTransform(progress, [start, start + step * 0.2, end - step * 0.1, end], [0, 1, 1, 0]);
  const scale = useTransform(progress, [start, start + step * 0.2, end - step * 0.1, end], [0.8, 1, 1, 0.8]);
  const x = useTransform(progress, [start, start + step * 0.2, end - step * 0.1, end], [-100, 0, 0, 100]);

  return (
    <motion.div
      style={{
        opacity,
        scale,
        x,
      }}
      className={cn(
        "absolute inset-0 flex flex-col justify-between p-8 lg:p-12 rounded-[32px]",
        "bg-white/80 dark:bg-white/[0.03] border border-slate-200 dark:border-white/10 backdrop-blur-xl shadow-2xl shadow-slate-200/50 dark:shadow-none",
        "group transition-all duration-500 hover:border-primary/20 dark:hover:border-primary/30"
      )}
    >
      {/* Gradient Background Layer */}
      <div className={cn("absolute inset-0 rounded-[32px] bg-gradient-to-br opacity-[0.05] dark:opacity-50", benefit.color)} />

      {/* Decorative Glow */}
      <div className="absolute -top-24 -right-24 w-64 h-64 bg-primary/[0.03] dark:bg-primary/10 rounded-full blur-[60px] pointer-events-none group-hover:bg-primary/[0.05] dark:group-hover:bg-primary/15 transition-colors duration-500" />

      <div className="relative z-10">
        <div className={cn(
          "w-16 h-16 rounded-2xl flex items-center justify-center mb-8",
          "bg-slate-50 dark:bg-white/5 border border-slate-100 dark:border-white/10 group-hover:scale-110 transition-transform duration-500 shadow-sm"
        )}>
          <benefit.icon className={cn("w-8 h-8", benefit.accent)} />
        </div>

        <h3 className="text-3xl lg:text-4xl font-bold text-slate-900 dark:text-white mb-4 leading-tight font-heading">
          {benefit.title}
        </h3>
      </div>

      <div className="relative z-10">
        <p className="text-lg lg:text-xl text-slate-600 dark:text-neutral-300 leading-relaxed font-body font-medium">
          {benefit.description}
        </p>

        {/* Subtle Indicator */}
        <div className="mt-8 flex items-center gap-2">
          <div className="flex gap-1">
            {Array.from({ length: total }).map((_, i) => (
              <div
                key={i}
                className={cn(
                  "h-1.5 rounded-full transition-all duration-300",
                  i === index ? "w-8 bg-primary" : "w-2 bg-slate-200 dark:bg-white/10"
                )}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Card Border Glow */}
      <div className="absolute inset-px rounded-[32px] border border-transparent bg-gradient-to-r from-transparent via-primary/[0.05] dark:via-primary/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-1000 -z-10" />
    </motion.div>
  );
}
