
"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { CTASection } from "@/components/CTASection";
import BlurText from "@/components/BlurText";
import { AnimatedSendButton } from "@/components/AnimatedSendButton";
import Threads from "@/components/Threads";

const heroHeadline = "Let's Start a Conversation.";
const heroSubheadline = "Have a question about BrokBuddy? We're here to help you scale your real estate business.";

export default function ContactPage() {
  return (
    <div className="bg-background min-h-screen w-full text-foreground selection:bg-primary/20">
      
      {/* Combined Header and Form Section */}
      <section className="relative w-full py-32 px-6 overflow-hidden flex items-center justify-center">
        <div className="absolute inset-0 z-0">
            <Image
                src="https://images.unsplash.com/photo-1520330979108-7d66e04b35e5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwxOXx8YnVpbGRpbmdzfGVufDB8fHx8MTc2NjIzMDU4M3ww&ixlib=rb-4.1.0&q=80&w=1080"
                alt="Skyscrapers and buildings"
                fill
                className="object-cover object-bottom-right opacity-20"
                data-ai-hint="skyscrapers buildings"
            />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/80 to-transparent dark:via-background/50" />
        </div>
        <div className="absolute inset-0 z-10 opacity-40 md:opacity-100">
          <Threads
            color={[0.12, 0.36, 0.61]}
            amplitude={1}
            distance={0}
            enableMouseInteraction={true}
          />
        </div>

        <div className="relative z-20 max-w-7xl w-full mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          
          {/* LEFT COLUMN: Header Text */}
          <div className="text-center lg:text-left">
            <BlurText
              text={heroHeadline}
              className="text-5xl md:text-7xl font-bold tracking-tight mb-6 text-foreground"
              delay={100}
              animateBy="words"
            />
            <BlurText
              text={heroSubheadline}
              className="text-xl text-muted-foreground max-w-lg mx-auto lg:mx-0"
              delay={50}
              animateBy="words"
            />
          </div>

          {/* RIGHT COLUMN: Contact Form */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="hero-card-surface rounded-3xl p-8 md:p-10 relative overflow-hidden"
          >
             <div className="absolute top-0 right-0 w-64 h-64 bg-primary/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 pointer-events-none" />
             
             <h3 className="text-2xl font-bold mb-2 relative z-10">Send a Message</h3>
             <p className="text-muted-foreground mb-8 relative z-10">We usually respond within 24 hours.</p>

             <ContactForm />
          </motion.div>

        </div>
      </section>

      {/* CTA Section reused */}
      <CTASection />

    </div>
  );
}

// --- Sub-Components ---

function ContactForm() {
  const [status, setStatus] = React.useState<'idle' | 'submitting' | 'success' | 'finished'>('idle');
  const [showSuccessScreen, setShowSuccessScreen] = React.useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('submitting');
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 2000));
    setStatus('success');
    // Wait for button animation to finish before showing success screen
    await new Promise(resolve => setTimeout(resolve, 1500));
    setStatus('finished');
    setShowSuccessScreen(true);
  };

  const resetForm = () => {
    setShowSuccessScreen(false);
    setStatus('idle');
  }

  if (showSuccessScreen) {
    return (
      <motion.div 
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="h-[400px] flex flex-col items-center justify-center text-center"
      >
        <div className="w-20 h-20 bg-primary/15 text-primary rounded-full flex items-center justify-center mb-6">
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-10 h-10">
            <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        </div>
        <h3 className="text-2xl font-bold text-foreground mb-2">Message Sent!</h3>
        <p className="text-muted-foreground">We'll get back to you shortly.</p>
        <button 
          onClick={resetForm}
          className="mt-8 text-primary hover:text-accent font-medium"
        >
          Send another message
        </button>
      </motion.div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6 relative z-10">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-2">
          <label className="text-sm font-medium text-muted-foreground">First Name</label>
          <input 
            required 
            type="text" 
            placeholder="John"
            className="w-full bg-background border border-border rounded-xl px-4 py-3 text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary/50 transition-colors"
          />
        </div>
        <div className="space-y-2">
          <label className="text-sm font-medium text-muted-foreground">Last Name</label>
          <input 
            required 
            type="text" 
            placeholder="Doe"
            className="w-full bg-background border border-border rounded-xl px-4 py-3 text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary/50 transition-colors"
          />
        </div>
      </div>

      <div className="space-y-2">
        <label className="text-sm font-medium text-muted-foreground">Email</label>
        <input 
          required 
          type="email" 
          placeholder="john@company.com"
          className="w-full bg-background border border-border rounded-xl px-4 py-3 text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary/50 transition-colors"
        />
      </div>

      <div className="space-y-2">
        <label className="text-sm font-medium text-muted-foreground">Subject</label>
        <select className="w-full bg-background border border-border rounded-xl px-4 py-3 text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary/50 transition-colors appearance-none">
          <option>General Inquiry</option>
          <option>Sales / Demo</option>
          <option>Support</option>
          <option>Partnership</option>
        </select>
      </div>

      <div className="space-y-2">
        <label className="text-sm font-medium text-muted-foreground">Message</label>
        <textarea 
          required 
          rows={4}
          placeholder="Tell us about your needs..."
          className="w-full bg-background border border-border rounded-xl px-4 py-3 text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary/50 resize-none"
        />
      </div>

      <div className="mt-8 flex justify-center">
        <AnimatedSendButton status={status} />
      </div>
    </form>
  );
}
