
'use client';
import { useState, useEffect } from 'react';
import CardSwap, { Card } from '@/components/CardSwap';
import { OnboardingText } from '@/components/OnboardingText';

export function OnboardingSection() {
  const [cardDimensions, setCardDimensions] = useState({ width: 400, height: 400, cardDistance: 60, verticalDistance: 70 });

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 1024) {
        setCardDimensions({ width: 300, height: 300, cardDistance: 10, verticalDistance: 10 });
      } else {
        setCardDimensions({ width: 400, height: 400, cardDistance: 60, verticalDistance: 70 });
      }
    };

    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);


  return (
    <section className="bg-background h-auto w-full py-24 px-12 overflow-hidden mx-auto relative">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 md:gap-12 w-full items-center relative">

        {/* Left Column: Text */}
        <div className="flex flex-col justify-center gap-8 z-10">
          <OnboardingText />
        </div>

        {/* Right Column: Cards */}
        <div className="w-full lg:h-[500px] flex justify-start lg:justify-center items-center relative mt-16 md:mt-32 lg:mt-24 lg:ml-[-40px]">
          <CardSwap
            width={cardDimensions.width}
            height={cardDimensions.height}
            cardDistance={cardDimensions.cardDistance}
            verticalDistance={cardDimensions.verticalDistance}
            delay={5000}
          >
            <Card className="p-6 flex flex-col justify-center gap-4">
              <span className="hero-gradient-text text-4xl font-black">
                01
              </span>
              <h3 className="text-xl font-bold text-primary">Discovery & Setup</h3>
              <p className="text-sm text-foreground dark:text-white leading-relaxed">
                We start with our Fast-Start ICC (Initial Configuration & Connection) to understand your team's needs, set up your admin accounts, and get your new website template ready.
              </p>
            </Card>
            <Card className="p-6 flex flex-col justify-center gap-4">
              <span className="hero-gradient-text text-4xl font-black">
                02
              </span>
              <h3 className="text-xl font-bold text-primary">Configuration & Integration</h3>
              <p className="text-sm text-foreground dark:text-white leading-relaxed">
                This is where we bring your platform to life. We connect your portals (Bayut, Property Finder) for auto-syndication, integrate your email, and customize your site with your logo, colors, and domain.
              </p>
            </Card>
            <Card className="p-6 flex flex-col justify-center gap-4">
              <span className="hero-gradient-text text-4xl font-black">
                03
              </span>
              <h3 className="text-xl font-bold text-primary">Launch & Accelerate</h3>
              <p className="text-sm text-foreground dark:text-white leading-relaxed">
                Your platform goes live. We provide thorough training so your team can unify leads, track deals, and (on Pro) leverage AI from day one. Our priority support is always here for you.
              </p>
            </Card>
          </CardSwap>
        </div>
      </div>
    </section>
  );
}
