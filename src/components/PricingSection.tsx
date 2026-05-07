
"use client";

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Check, X, Lock, Unlock } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';
import { useNavigation } from '@/context/NavigationContext';

type BillingCycle = 'monthly' | 'annual';

const pricingData = [
  {
    title: 'Standard',
    description: 'Perfect for starters and small teams.',
    features: [
      { text: 'Customizable Website (BrokBuddy Templates)', included: true },
      { text: 'Property Management Tools', included: true },
      { text: 'CRM & Basic Kanban Pipeline', included: true },
      { text: 'Basic Reports & Dashboards', included: true },
      { text: 'Basic Portal Syndication', included: true },
      { text: 'AI Chatbot & Description Generation', included: false },
      { text: 'Automated Follow-up Sequences', included: false },
      { text: 'Advanced Analytics Dashboard', included: false },
    ],
    highlight: false,
  },
  {
    title: 'Pro',
    description: "Exclusive and Advanced AI features",
    features: [
      { text: 'Listing Quality Score (LQS)', included: true },
      { text: 'AI-Based Chatbot Search', included: true },
      { text: 'AI-Based Content Generation', included: true },
      { text: 'Automated Follow-up Sequences', included: true },
      { text: 'Advanced Analytics & Reports (PDF/Excel)', included: true },
      { text: 'Integrated Scheduling + Google Calendar Sync', included: true },
      { text: 'Auto-Generated Branded Brochures', included: true },
      { text: 'Advanced Role-Based Access', included: true },
    ],
    highlight: true,
  },
];

const PricingCard = ({ plan, billingCycle }: { plan: typeof pricingData[0], billingCycle: BillingCycle }) => {
  const { launchMission } = useNavigation();

  const handleCTAClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    window.open('https://calendly.com/brokbuddy/30min', '_blank');
  };

  const priceVariants = {
    initial: { y: 20, opacity: 0, scale: 0.9 },
    animate: { y: 0, opacity: 1, scale: 1, transition: { type: 'spring', stiffness: 200, damping: 20 } },
    exit: { y: -20, opacity: 0, scale: 0.9, transition: { duration: 0.2 } },
  };

  return (
    <div
      className={cn(
        "relative h-full w-full rounded-2xl bg-card border-2 p-8 transition-all duration-300 group overflow-hidden flex flex-col",
        plan.highlight
          ? "border-primary shadow-[0_0_40px_hsl(var(--primary)/0.16)]"
          : "border-border hover:border-primary/40"
      )}
    >
      {plan.highlight && (
        <div className="absolute top-0 right-0 bg-primary text-white text-xs font-bold px-6 py-1 transform rotate-45 translate-x-8 translate-y-5 shadow-md">
          Recommended
        </div>
      )}

      <div className="mb-4">
        <h3 className={cn("text-2xl font-bold", plan.highlight ? "text-primary" : "text-foreground")}>
          {plan.title}
        </h3>
        {plan.highlight ? (
          <div className="relative inline-block mt-2 h-10">
            <div className="flex items-center gap-2 rounded-full bg-primary/10 px-4 py-2 text-sm font-bold text-primary">
              <div className="w-2 h-2 bg-primary rounded-full animate-pulse"></div>
              Powered by AI
            </div>
            <div className="absolute inset-0 rounded-full bg-primary/20 blur-lg animate-pulse" style={{ animationDelay: '0.5s' }} />
          </div>
        ) : (
          <p className="text-muted-foreground text-sm mt-2 h-10">{plan.description}</p>
        )}
      </div>

      <ul className="flex-1 space-y-4 mb-8">
        {plan.features.map((feature, i) => (
          <li key={i} className="flex items-start text-muted-foreground text-sm">
            {feature.included ? (
              <Check className={cn("w-5 h-5 mr-3 shrink-0", plan.highlight ? "text-primary" : "text-accent")} />
            ) : (
              <X className="w-5 h-5 mr-3 shrink-0 text-foreground/35" />
            )}
            <span>{feature.text}</span>
          </li>
        ))}
      </ul>

      <button onClick={handleCTAClick} className="mt-auto w-full">
        {plan.highlight ? (
          <div
            className={cn(
              "group/button w-full py-4 rounded-full font-medium transition-all duration-300 text-white flex items-center justify-center gap-2",
              "bg-gradient-to-r from-primary via-accent to-primary bg-[length:200%_100%]",
              "hover:bg-[100%_0] shadow-lg hover:shadow-primary/30 text-base"
            )}
          >
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5 transition-transform duration-300 group-hover/button:rotate-12">
              <path d="M12.0006 18.26L4.94715 22.2082L6.52248 14.2799L0.587891 8.7918L8.61493 7.84006L12.0006 0.5L15.3862 7.84006L23.4132 8.7918L17.4787 14.2799L19.054 22.2082L12.0006 18.26Z" />
            </svg>
            Get Started
          </div>
        ) : (
          <div
            className={cn(
              "w-full py-3 rounded-full font-medium transition-all duration-200",
              "bg-transparent text-primary border-2 border-primary hover:bg-primary hover:text-white"
            )}
          >
            Get Started
          </div>
        )}
      </button>
    </div>
  );
};

export function PricingSection() {
  const [billingCycle, setBillingCycle] = useState<BillingCycle>('monthly');

  const handleToggle = (checked: boolean) => {
    setBillingCycle(checked ? 'annual' : 'monthly');
  };

  return (
    <section id="pricing" className="bg-background py-24 w-full overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">

        <div className="text-center mb-20">
          <span className="text-primary font-bold uppercase tracking-wider text-sm mb-4 block">Pricing</span>
          <h2 className="text-4xl md:text-6xl font-bold text-foreground mb-8">Simple, Transparent Pricing</h2>

          <div className="flex items-center justify-center space-x-4 mt-8">
            <Label htmlFor="billing-toggle" className={cn("font-medium", billingCycle === 'monthly' ? 'text-foreground' : 'text-muted-foreground')}>
              Monthly
            </Label>
            <Switch
              id="billing-toggle"
              checked={billingCycle === 'annual'}
              onCheckedChange={handleToggle}
            />
            <Label htmlFor="billing-toggle" className={cn("font-medium", billingCycle === 'annual' ? 'text-foreground' : 'text-muted-foreground')}>
              Yearly <span className="text-primary font-bold">(-15%)</span>
            </Label>
          </div>

        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {pricingData.map((plan, index) => (
            <PricingCard key={index} plan={plan} billingCycle={billingCycle} />
          ))}
        </div>

      </div>
    </section>
  );
}
