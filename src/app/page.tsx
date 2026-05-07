

import dynamic from 'next/dynamic';
import { optimizeHeadline, type HeadlineOptimizationInput } from '@/ai/flows/dynamic-headline-optimization';

const HeroSection = dynamic(() => import('@/components/hero-section').then(mod => mod.HeroSection));

const OnboardingSection = dynamic(() => import('@/components/onboarding-section').then(mod => mod.OnboardingSection));

const MagicBento = dynamic(() => import('@/components/MagicBento'));

const BenefitsSection = dynamic(() => import('@/components/BenefitsSection').then(mod => mod.BenefitsSection));

const PricingSection = dynamic(() => import('@/components/PricingSection').then(mod => mod.PricingSection));

const CTASection = dynamic(() => import('@/components/CTASection').then(mod => mod.CTASection));

const FaqSection = dynamic(() => import('@/components/FaqSection').then(mod => mod.FaqSection));



export default async function Home() {
  const headlineInput: HeadlineOptimizationInput = {
    currentHeadline: "Effortless Property Management. Intelligent Growth.",
    currentSubheadline: "Boost sales with smart property management, unified comms, and AI automation.",
    performanceMetrics: {
      conversionRate: 0.05,
      bounceRate: 0.5,
      timeOnPage: 90,
    },
    targetAudience: "Modern real estate professionals, agents, and brokerages seeking efficiency and scalable growth.",
    keywords: "real estate software, property management, AI real estate, brokerage tools, unified communications",
  };

  let optimizedCopy;
  if (process.env.GEMINI_API_KEY && process.env.GEMINI_API_KEY !== 'YOUR_API_KEY_HERE') {
    try {
      optimizedCopy = await optimizeHeadline(headlineInput);
    } catch (error) {
      console.log("AI headline optimization failed:", error);
      // Fallback to default copy
      optimizedCopy = {
        optimizedHeadline: headlineInput.currentHeadline,
        optimizedSubheadline: headlineInput.currentSubheadline,
        reasoning: "Using default copy due to an error in AI optimization.",
      };
    }
  } else {
    console.log("GEMINI_API_KEY not found or is a placeholder. Skipping AI headline optimization.");
    optimizedCopy = {
      optimizedHeadline: headlineInput.currentHeadline,
      optimizedSubheadline: headlineInput.currentSubheadline,
      reasoning: "Using default copy. Add GEMINI_API_KEY to .env to enable AI-powered headlines.",
    };
  }


  return (
    <div className="flex min-h-screen w-full flex-col bg-background">
      <main className="flex-1">
        <HeroSection
          headline={optimizedCopy.optimizedHeadline}
          subheadline={optimizedCopy.optimizedSubheadline}
        />
        <OnboardingSection />
        <section id="services" className="w-full py-24 bg-background">
          <div className="text-center mb-12 px-4">
            <h2 className="font-headline text-4xl md:text-6xl font-bold text-foreground">
              Your <span className="text-accent">All-in-One</span> Growth Engine
            </h2>
            <p className="mt-4 text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto">
              Innovative solutions and AI-powered tools designed for your real estate business.
            </p>
          </div>
          <MagicBento
            textAutoHide={true}
            enableStars={true}
            enableSpotlight={true}
            enableBorderGlow={true}
            enableTilt={true}

            enableMagnetism={true}
            clickEffect={true}
            spotlightRadius={300}
            particleCount={12}
            glowColor="31, 91, 155"
          />
        </section>
        <BenefitsSection />
        <PricingSection />
        {/* <TestimonialsSection /> */}
        <FaqSection />
        <CTASection />
      </main>
    </div>
  );
}
