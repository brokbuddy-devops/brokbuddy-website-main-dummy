"use client";

import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { Check } from "lucide-react";
import { cn } from "@/lib/utils";

const PRICING_OPTIONS = {
  AED: { price: 299, currency: "AED" },
  AUD: { price: 199, currency: "AUD" },
} as const;

type CurrencyCode = keyof typeof PRICING_OPTIONS;

const DEFAULT_CURRENCY: CurrencyCode = "AED";
const CURRENCY_OPTIONS = Object.keys(PRICING_OPTIONS) as CurrencyCode[];

export function BrochurePricing() {
  // IP-based geo pricing is temporarily disabled in favor of a manual selector.
  const [selectedCurrency, setSelectedCurrency] =
    useState<CurrencyCode>(DEFAULT_CURRENCY);
  const pricing = PRICING_OPTIONS[selectedCurrency];

  const handleCTAClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    window.open("https://calendly.com/brokbuddy/30min", "_blank");
  };

  return (
    <section className="py-24 px-6 bg-background text-foreground">
      <div className="max-w-7xl mx-auto text-center">
        <div className="max-w-3xl mx-auto reveal">
          <h2 className="text-3xl md:text-5xl font-headline mb-8 text-primary">
            Scale Without the Friction
          </h2>
          <div className="inline-block p-12 md:p-16 rounded-[3rem] bg-muted border border-border/10 relative group overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-2 bg-accent" />

            <p className="text-sm font-body text-muted-foreground uppercase tracking-widest mb-4">
              Enterprise Foundation
            </p>
            <div className="mb-8 flex justify-center">
              <div className="inline-flex rounded-full border border-border bg-background/70 p-1">
                {CURRENCY_OPTIONS.map((currency) => {
                  const isActive = currency === selectedCurrency;

                  return (
                    <button
                      key={currency}
                      type="button"
                      aria-pressed={isActive}
                      onClick={() => setSelectedCurrency(currency)}
                      className={cn(
                        "rounded-full px-4 py-2 text-sm font-semibold transition-all duration-200",
                        isActive
                          ? "bg-accent text-accent-foreground shadow-sm"
                          : "text-muted-foreground hover:text-foreground"
                      )}
                    >
                      {currency}
                    </button>
                  );
                })}
              </div>
            </div>
            <div className="flex items-center justify-center space-x-2 mb-8">
              <span className="text-xl md:text-2xl font-body text-muted-foreground">
                from
              </span>
              <span className="text-5xl md:text-7xl font-headline text-primary">
                {pricing.currency} {pricing.price}
              </span>
              <span className="text-lg font-body text-muted-foreground">
                /mo
              </span>
            </div>

            <ul className="space-y-4 mb-10 text-left max-w-xs mx-auto">
              <li className="flex items-center space-x-3 text-foreground/80 font-body">
                <Check className="w-5 h-5 text-accent" />
                <span>2 Premium Broker Seats Included</span>
              </li>
              <li className="flex items-center space-x-3 text-foreground/80 font-body">
                <Check className="w-5 h-5 text-accent" />
                <span>All Platform Modules</span>
              </li>
              <li className="flex items-center space-x-3 text-foreground/80 font-body">
                <Check className="w-5 h-5 text-accent" />
                <span>AI Feature Set</span>
              </li>
            </ul>

            <Button className="w-full h-14 rounded-2xl bg-accent text-accent-foreground hover:bg-accent/90 text-lg font-semibold group shadow-lg shadow-accent/10" onClick={handleCTAClick}>
              Get Started Now{" "}<Check className="ml-2 w-5 h-5 group-hover:scale-110 transition-transform" />
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}

