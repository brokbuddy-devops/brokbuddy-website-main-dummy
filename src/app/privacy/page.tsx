"use client";

import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft } from 'lucide-react';
import Link from 'next/link';

const ScrambleText = ({ text }: { text: string }) => {
    const [displayText, setDisplayText] = useState(text);
    const chars = '!<>-_\\/[]{}—=+*^?#________';

    useEffect(() => {
        let isMounted = true;
        const intervalId = setInterval(() => {
            if (!isMounted) return;
            let iteration = 0;
            const scrambleInterval = setInterval(() => {
                if (!isMounted) {
                    clearInterval(scrambleInterval);
                    return;
                }
                setDisplayText(prev => prev.split("")
                    .map((_, index) => {
                        if (index < iteration) {
                            return text[index];
                        }
                        return chars[Math.floor(Math.random() * chars.length)];
                    })
                    .join("")
                );

                if (iteration >= text.length) {
                    clearInterval(scrambleInterval);
                    setDisplayText(text);
                }
                iteration += 1 / 3;
            }, 30);
        }, 3000);

        return () => {
            isMounted = false;
            clearInterval(intervalId);
        };
    }, [text]);

    return <span>{displayText}</span>;
};


export default function PrivacyPolicyPage() {
  return (
    <div className="hero-dark-shell relative min-h-screen font-mono selection:bg-primary/20 text-white flex flex-col items-center p-8 pt-24 md:pt-28 overflow-hidden">
        <div className="absolute inset-0 z-0 animated-grid-bg opacity-30" />
        
        <div className="w-full max-w-7xl mx-auto z-20 flex-shrink-0">
            <Link href="/" className="group inline-flex items-center gap-2 text-sm text-neutral-400 hover:text-primary transition-colors">
                <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1" />
                Return to Mission Control
            </Link>
        </div>

        <div className="relative z-10 flex flex-col items-center justify-center gap-6 flex-grow w-full">
            <motion.div
                className="border border-primary/40 bg-primary/8 text-primary tracking-widest text-lg md:text-xl px-8 md:px-12 py-5 rounded-full backdrop-blur-md"
                animate={{
                    boxShadow: ['0 0 0px rgba(var(--primary-rgb), 0)', '0 0 20px rgba(var(--primary-rgb), 0.55)', '0 0 0px rgba(var(--primary-rgb), 0)']
                }}
                transition={{
                    duration: 2,
                    repeat: Infinity,
                    ease: "easeInOut"
                }}
            >
                <ScrambleText text="COMING SOON" />
            </motion.div>

            <div className="w-48 h-2 bg-neutral-800 rounded-full overflow-hidden mt-4">
                 <motion.div
                    className="h-full bg-primary"
                    initial={{ width: '0%' }}
                    animate={{ width: '100%' }}
                    transition={{ duration: 3, repeat: Infinity, ease: 'linear' }}
                />
            </div>
            <p className="text-xs text-neutral-500">SYSTEM_UPGRADING...</p>
        </div>
        
        <div className="h-8 flex-shrink-0"></div>
    </div>
  );
}
