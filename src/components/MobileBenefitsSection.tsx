"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { Marquee } from './ui/marquee';
import { cn } from '@/lib/utils';
import { AnimatedTrendingUpIcon } from './AnimatedTrendingUpIcon';
import { AnimatedWalletIcon } from './AnimatedWalletIcon';
import { AnimatedUserIcon } from './AnimatedUserIcon';
import { AnimatedExpandIcon } from './AnimatedExpandIcon';
import { AnimatedZapIcon } from './AnimatedZapIcon';
import { AppWindowMac } from './AppWindowMac';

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

export function MobileBenefitsSection() {
  return (
    <section className="relative bg-white dark:bg-background py-20 lg:hidden overflow-hidden transition-colors duration-500">
      {/* Background Decorative Elements */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 -left-1/4 w-[80%] h-[50%] bg-primary/5 dark:bg-primary/10 rounded-full blur-[80px]" />
      </div>

      <div className="px-6 mb-12 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="text-primary font-bold uppercase tracking-widest text-xs mb-3 block">
            The Advantage
          </span>
          <h2 className="text-3xl font-bold text-slate-900 dark:text-white mb-4 leading-tight font-heading">
            Why Leaders <span className="hero-gradient-text">Choose BrokBuddy</span>
          </h2>
          <p className="text-slate-600 dark:text-neutral-400 text-sm max-w-md">
            Empower your team with industry-leading AI tools designed to scale your real estate operations.
          </p>
        </motion.div>
      </div>

      <div className="relative">
        <Marquee pauseOnHover className="[--duration:30s]">
          {benefits.map((benefit, idx) => (
            <div
              key={idx}
              className={cn(
                "relative w-[280px] h-[320px] p-6 rounded-[24px] flex flex-col justify-between overflow-hidden",
                "bg-white/80 dark:bg-white/[0.03] border border-slate-200 dark:border-white/10 backdrop-blur-xl",
                "shadow-lg shadow-slate-200/50 dark:shadow-none"
              )}
            >
              {/* Gradient Background Layer */}
              <div className={cn("absolute inset-0 rounded-[24px] bg-gradient-to-br opacity-[0.05] dark:opacity-40", benefit.color)} />
              
              <div className="relative z-10">
                <div className={cn(
                  "w-12 h-12 rounded-xl flex items-center justify-center mb-6",
                  "bg-slate-50 dark:bg-white/5 border border-slate-100 dark:border-white/10 shadow-sm"
                )}>
                  <benefit.icon className={cn("w-6 h-6", benefit.accent)} />
                </div>

                <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-3 leading-tight font-heading">
                  {benefit.title}
                </h3>
                <p className="text-sm text-slate-600 dark:text-neutral-300 leading-relaxed font-body font-medium">
                  {benefit.description}
                </p>
              </div>

              {/* Card Footer Decoration */}
              <div className="relative z-10 flex items-center justify-between">
                 <div className="h-1 w-12 rounded-full bg-primary/20 dark:bg-primary/20" />
                 <span className="text-[10px] font-bold text-primary/60 dark:text-primary/70 uppercase tracking-tighter">Enterprise Ready</span>
              </div>
            </div>
          ))}
        </Marquee>

        {/* Gradient Fades for Marquee */}
        <div className="pointer-events-none absolute inset-y-0 left-0 w-1/4 bg-gradient-to-r from-white dark:from-background" />
        <div className="pointer-events-none absolute inset-y-0 right-0 w-1/4 bg-gradient-to-l from-white dark:from-background" />
      </div>
    </section>
  );
}
