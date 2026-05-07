"use client";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { motion } from "framer-motion";
import CountryRadar from "./CountryRadar";

const faqs = [
  {
    question: "Why is global real estate a good investment?",
    answer: "Global real estate offers diversification, hedge against inflation, potential for capital appreciation, and passive income through rentals. It provides exposure to different markets, currencies, and economic cycles, reducing overall portfolio risk while offering tangible asset ownership."
  },
  {
    question: "Which countries have the best real estate opportunities?",
    answer: "Top real estate markets vary by investment goals, but consistently strong performers include the United States, United Kingdom, Germany, Australia, Canada, Singapore, and emerging markets like Portugal, Spain, and select Southeast Asian countries. Each offers unique benefits in terms of stability, growth potential, and regulatory environment."
  },
  {
    question: "Are global real estate prices rising or falling?",
    answer: "Global real estate trends vary significantly by region. While some markets experience cooling due to interest rate hikes and economic uncertainty, others show resilience or growth driven by urbanization, limited supply, and demographic shifts. It's essential to analyze specific markets rather than relying on global averages."
  },
  {
    question: "What does an international real estate agent do?",
    answer: "International real estate agents facilitate cross-border property transactions, providing market expertise, legal guidance, currency exchange assistance, and coordination with local professionals. They help navigate different legal systems, tax implications, and cultural nuances while connecting buyers with suitable properties worldwide."
  },
  {
    question: "Can you invest in foreign real estate remotely?",
    answer: "Yes, remote investment is increasingly common through virtual tours, digital documentation, and international legal representation. However, it requires thorough due diligence, understanding of local laws, tax implications, currency risks, and often working with trusted local professionals to ensure secure transactions."
  }
];

export function FaqSection() {
  return (
    <section className="bg-white dark:bg-background w-full py-32 relative overflow-hidden transition-colors duration-500">
      {/* Subtle background glow - Theme Aware */}
      <div className="absolute top-0 left-1/4 w-96 h-96 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 rounded-full blur-[120px] pointer-events-none" />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
      >
        <h2 className="text-4xl text-center md:text-6xl font-bold mb-16 mx-5 text-slate-900 dark:text-white leading-tight font-heading">
          Global Impact & <span className="hero-gradient-text">Common Queries</span>
        </h2>
      </motion.div>
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 lg:gap-24 items-center relative z-10">

        {/* Left: Text & Accordion */}
        <div className="flex flex-col">

          <Accordion type="single" collapsible className="w-full space-y-4">
            {faqs.map((faq, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <AccordionItem
                  value={`item-${index}`}
                  className="border border-slate-200 dark:border-white/5 bg-slate-50/50 dark:bg-white/[0.02] rounded-2xl px-6 hover:bg-slate-50 dark:hover:bg-white/[0.04] transition-all duration-300 overflow-hidden"
                >
                  <AccordionTrigger className="text-lg text-left text-slate-900 dark:text-neutral-200 hover:no-underline py-6 font-heading">
                    {faq.question}
                  </AccordionTrigger>
                  <AccordionContent className="text-slate-600 dark:text-neutral-400 text-base leading-relaxed pb-6 font-body">
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              </motion.div>
            ))}
          </Accordion>
        </div>

        {/* Right: Radar Animation */}
        <div className="lg:block hidden relative aspect-square w-full flex items-center justify-center lg:mt-0">
          <div className="absolute inset-0 bg-primary/[0.04] dark:bg-primary/10 rounded-full blur-[80px]" />
          <div className="relative w-full h-full scale-100 md:scale-110">
            <CountryRadar />
          </div>
        </div>
      </div>
    </section>
  );
}
