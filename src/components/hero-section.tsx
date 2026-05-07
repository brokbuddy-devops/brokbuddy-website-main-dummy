
"use client";
import React, { useState, useEffect } from "react";
import { ContainerScroll } from "./container-scroll-animation";
import Image from "next/image";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";

const ROLLING_WORDS = ["Better ROI", "Smarter Leads", "Happy Tenants", "Seamless Workflows"];

export function HeroSection() {
  const dashboardImage = PlaceHolderImages.find(img => img.id === 'dashboard-preview');
  const [wordIndex, setWordIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setWordIndex((prev) => (prev + 1) % ROLLING_WORDS.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  const headlineVariants = {
    hidden: { y: 100, opacity: 0 },
    visible: (i: number) => ({
      y: 0,
      opacity: 1,
      transition: {
        delay: i * 0.1,
        duration: 0.8,
        ease: [0.33, 1, 0.68, 1],
      },
    }),
  };

  const fadeUpVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        delay: 0.6,
        duration: 0.8,
        ease: "easeOut",
      },
    },
  };

  return (
    <div className="flex flex-col overflow-hidden bg-background relative font-sans">
      <div className="absolute inset-0 z-0 opacity-[0.03] pointer-events-none">
        <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
              <path d="M 40 0 L 0 0 0 40" fill="none" stroke="currentColor" strokeWidth="1" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)" />
        </svg>
      </div>

      <ContainerScroll
        titleComponent={
          <div className="flex flex-col items-center justify-center space-y-6 md:space-y-8 px-4 font-sans">
            <div className="overflow-hidden">
              <motion.h1
                custom={0}
                initial="hidden"
                animate="visible"
                variants={headlineVariants}
                className="text-3xl sm:text-4xl md:text-6xl font-extrabold tracking-tight text-foreground text-center font-sans"
              >
                Effortless Property Management.
              </motion.h1>
              <motion.h1
                custom={1}
                initial="hidden"
                animate="visible"
                variants={headlineVariants}
                className="text-3xl sm:text-4xl md:text-6xl font-extrabold tracking-tight text-primary text-center italic mt-1 md:mt-2 font-sans"
              >
                Intelligent Growth.
              </motion.h1>
            </div>

            <motion.p
              initial="hidden"
              animate="visible"
              variants={fadeUpVariants}
              className="text-base sm:text-lg md:text-xl text-muted-foreground max-w-2xl text-center font-medium leading-relaxed font-sans"
            >
              Boost sales with smart property management, unified comms, and AI automation.
            </motion.p>

            <motion.div
              initial="hidden"
              animate="visible"
              variants={fadeUpVariants}
              className="flex flex-col items-center gap-6 md:gap-8 pt-2 md:pt-4"
            >
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4 w-full sm:w-auto">
                <Button
                  size="lg"
                  className="group h-12 md:h-14 px-8 bg-primary hover:bg-primary/90 text-white font-bold rounded-full text-base md:text-lg shadow-lg hover:shadow-primary/20 hover:scale-105 transition-all duration-300 overflow-hidden relative font-sans w-full sm:w-auto"
                >
                  <div className="relative h-6 md:h-7 overflow-hidden pointer-events-none">
                    <motion.div
                      className="flex flex-col h-12 md:h-14"
                      transition={{ duration: 0.4, ease: [0.23, 1, 0.32, 1] }}
                      whileHover={{ y: -28 }}
                    >
                      <span className="h-6 md:h-7 flex items-center justify-center">Book a Free Demo</span>
                      <span className="h-6 md:h-7 flex items-center justify-center italic">Get Started Now</span>
                    </motion.div>
                  </div>
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  className="h-12 md:h-14 px-8 border-black border-px text-black font-bold rounded-full text-base md:text-lg hover:bg-black hover:text-white transition-all duration-300 font-sans w-full sm:w-auto"
                >
                  See Plans
                </Button>
              </div>

              <div className="flex flex-col sm:flex-row items-center gap-2 sm:gap-3 text-xs md:text-sm font-bold text-muted-foreground/60 uppercase tracking-[0.2em] font-sans">
                <span>Delivering</span>
                <div className="h-6 overflow-hidden relative w-48 sm:w-64 border-b border-primary/20">
                  <AnimatePresence mode="wait">
                    <motion.span
                      key={ROLLING_WORDS[wordIndex]}
                      initial={{ y: 20, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      exit={{ y: -20, opacity: 0 }}
                      transition={{ duration: 0.5, ease: "circOut" }}
                      className="absolute inset-0 flex items-center justify-center text-primary italic font-sans"
                    >
                      {ROLLING_WORDS[wordIndex]}
                    </motion.span>
                  </AnimatePresence>
                </div>
              </div>
            </motion.div>
          </div>
        }
      >
        <div className="dash-frame">

          <div className="dash-titlebar">
            <div className="dash-dot" style={{ background: "#FF5F57" }}></div>
            <div className="dash-dot" style={{ background: "#FFBD2E" }}></div>
            <div className="dash-dot" style={{ background: "#28CA41" }}></div>
            <div className="dash-url">
              <svg viewBox="0 0 11 11" fill="none">
                <rect x="1" y="2" width="9" height="7" rx="1.5" stroke="currentColor" strokeWidth="1" />
                <path d="M3.5 5.5h4M3.5 7h2" stroke="currentColor" strokeWidth="1" strokeLinecap="round" />
              </svg>
              app.brokbuddy.com/dashboard
            </div>
          </div>

          <div className="dash-toast">
            <div className="dash-toast-icon">&#10003;</div>
            <div className="dash-toast-copy">
              <div className="dash-toast-title">New lead assigned</div>
              <div className="dash-toast-meta">Auto-distributed &rarr; Ahmed</div>
            </div>
          </div>

          <div className="dash-body">

            <div className="dash-sidebar">
              <div className="dash-sn active">
                <svg viewBox="0 0 14 14" fill="none"><rect x="1" y="1" width="5" height="5" rx="1" stroke="currentColor" strokeWidth="1.2" /><rect x="8" y="1" width="5" height="5" rx="1" stroke="currentColor" strokeWidth="1.2" /><rect x="1" y="8" width="5" height="5" rx="1" stroke="currentColor" strokeWidth="1.2" /><rect x="8" y="8" width="5" height="5" rx="1" stroke="currentColor" strokeWidth="1.2" /></svg>
                Dashboard
              </div>
              <div className="dash-sn">
                <svg viewBox="0 0 14 14" fill="none"><circle cx="7" cy="5" r="2.5" stroke="currentColor" strokeWidth="1.2" /><path d="M2 13c0-2.8 2.2-5 5-5s5 2.2 5 5" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" /></svg>
                Leads
              </div>
              <div className="dash-sn">
                <svg viewBox="0 0 14 14" fill="none"><rect x="1" y="3" width="12" height="9" rx="1.5" stroke="currentColor" strokeWidth="1.2" /><path d="M4 3V2M10 3V2M1 6h12" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" /></svg>
                Pipeline
              </div>
              <div className="dash-sn">
                <svg viewBox="0 0 14 14" fill="none"><rect x="1" y="2" width="12" height="10" rx="1.5" stroke="currentColor" strokeWidth="1.2" /><path d="M4 6h6M4 9h4" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" /></svg>
                Listings
              </div>
              <div className="dash-sg">Intelligence</div>
              <div className="dash-sn">
                <svg viewBox="0 0 14 14" fill="none"><path d="M2 10l3-3 2 2 5-6" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" /></svg>
                Analytics
              </div>
              <div className="dash-sn">
                <svg viewBox="0 0 14 14" fill="none"><path d="M7 1l1.5 3.5L12 5 9.5 7.5l.5 3.5L7 9.5 4 11l.5-3.5L2 5l3.5-.5L7 1z" stroke="currentColor" strokeWidth="1.2" strokeLinejoin="round" /></svg>
                AI Tools
              </div>
              <div className="dash-sg">Settings</div>
              <div className="dash-sn">
                <svg viewBox="0 0 14 14" fill="none"><circle cx="7" cy="7" r="2" stroke="currentColor" strokeWidth="1.2" /><path d="M7 1v2M7 11v2M1 7h2M11 7h2" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" /></svg>
                Settings
              </div>
            </div>
            <div className="dash-main">
              <div className="dash-greeting">Good morning, Ahmed &mdash; here&rsquo;s your agency today</div>

              <div className="kpis">
                <div className="kpi">
                  <div className="kpi-v">48</div>
                  <div className="kpi-l">Active Leads</div>
                  <div className="kpi-d">&#9650; +12 this week</div>
                </div>
                <div className="kpi">
                  <div className="kpi-v">14</div>
                  <div className="kpi-l">Open Deals</div>
                  <div className="kpi-d">3 offers pending</div>
                </div>
                <div className="kpi">
                  <div className="kpi-v">87%</div>
                  <div className="kpi-l">Avg. Lead Score</div>
                  <div className="kpi-d">&#9650; +6&thinsp;pts this month</div>
                </div>
                <div className="kpi">
                  <div className="kpi-v">AED&thinsp;4.2M</div>
                  <div className="kpi-l">Pipeline Value</div>
                  <div className="kpi-d">&#9650; +32% vs last month</div>
                </div>
              </div>

              <div className="chart-row">
                <div className="chart-box">
                  <div className="chart-lbl">Revenue trend &mdash; last 6 months</div>
                  <div className="chart-bars">
                    <div className="bar-g"><div className="bar-f" style={{ height: "42%", opacity: 0.45 }}></div><div className="bar-m">Jan</div></div>
                    <div className="bar-g"><div className="bar-f" style={{ height: "55%", opacity: 0.55 }}></div><div className="bar-m">Feb</div></div>
                    <div className="bar-g"><div className="bar-f" style={{ height: "48%", opacity: 0.5 }}></div><div className="bar-m">Mar</div></div>
                    <div className="bar-g"><div className="bar-f" style={{ height: "70%", opacity: 0.7 }}></div><div className="bar-m">Apr</div></div>
                    <div className="bar-g"><div className="bar-f" style={{ height: "65%", opacity: 0.65 }}></div><div className="bar-m">May</div></div>
                    <div className="bar-g"><div className="bar-f" style={{ height: "92%" }}></div><div className="bar-m">Jun</div></div>
                  </div>
                </div>
                <div className="leads-box">
                  <div className="leads-hd">
                    <div className="leads-t">Recent Leads</div>
                    <div className="leads-b">48 active</div>
                  </div>
                  <div className="lead-r">
                    <div className="lead-av" style={{ background: "#0D2B4B" }}>KA</div>
                    <div className="lead-i"><div className="lead-n">Khalid Al-Farsi</div><div className="lead-s">Bayut &middot; AED&thinsp;2.8M &middot; 3m ago</div></div>
                    <div className="lead-t t-hot">Hot</div>
                  </div>
                  <div className="lead-r">
                    <div className="lead-av" style={{ background: "#166534" }}>SR</div>
                    <div className="lead-i"><div className="lead-n">Sarah Reynolds</div><div className="lead-s">Domain &middot; AUD&thinsp;1.2M &middot; 20m ago</div></div>
                    <div className="lead-t t-warm">Warm</div>
                  </div>
                  <div className="lead-r">
                    <div className="lead-av" style={{ background: "#1B64C8" }}>FM</div>
                    <div className="lead-i"><div className="lead-n">Faisal Mohammed</div><div className="lead-s">Prop Finder &middot; AED&thinsp;900K &middot; 1h ago</div></div>
                    <div className="lead-t t-new">New</div>
                  </div>
                </div>
              </div>

              <div className="minis">
                <div className="mini">
                  <div className="mini-t">Agent Leaderboard</div>
                  <div className="mini-r"><div className="mini-l">Ahmed M.</div><div className="mini-bw"><div className="mini-bf" style={{ width: "90%" }}></div></div><div className="mini-v">12 deals</div></div>
                  <div className="mini-r"><div className="mini-l">Sara K.</div><div className="mini-bw"><div className="mini-bf" style={{ width: "70%", opacity: 0.7 }}></div></div><div className="mini-v">9 deals</div></div>
                  <div className="mini-r"><div className="mini-l">James T.</div><div className="mini-bw"><div className="mini-bf" style={{ width: "55%", opacity: 0.55 }}></div></div><div className="mini-v">7 deals</div></div>
                </div>
                <div className="mini">
                  <div className="mini-t">Portal Performance</div>
                  <div className="mini-r"><div className="mini-l">Bayut</div><div className="mini-bw"><div className="mini-bf" style={{ width: "82%" }}></div></div><div className="mini-v">38 leads</div></div>
                  <div className="mini-r"><div className="mini-l">Prop Finder</div><div className="mini-bw"><div className="mini-bf" style={{ width: "60%", opacity: 0.7 }}></div></div><div className="mini-v">24 leads</div></div>
                  <div className="mini-r"><div className="mini-l">Domain</div><div className="mini-bw"><div className="mini-bf" style={{ width: "44%", opacity: 0.55 }}></div></div><div className="mini-v">18 leads</div></div>
                </div>
                <div className="mini">
                  <div className="mini-t">Listing Quality (GLS)</div>
                  <div className="mini-r"><div className="mini-l">Palm Villa</div><div className="mini-bw"><div className="mini-bf" style={{ width: "87%" }}></div></div><div className="mini-v">87</div></div>
                  <div className="mini-r"><div className="mini-l">JBR Studio</div><div className="mini-bw"><div className="mini-bf" style={{ width: "72%", opacity: 0.7 }}></div></div><div className="mini-v">72</div></div>
                  <div className="mini-r"><div className="mini-l">Marina Apt</div><div className="mini-bw"><div className="mini-bf" style={{ width: "61%", opacity: 0.55 }}></div></div><div className="mini-v">61 &#9888;</div></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </ContainerScroll>
    </div>
  );
}
