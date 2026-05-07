
'use client';

import React, { useRef, useState, useEffect } from 'react';
import { motion, useScroll, useTransform, type MotionValue } from 'framer-motion';
import { ArrowDown, Linkedin } from 'lucide-react';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import BlurIn from '@/components/BlurIn';
import Threads from '@/components/Threads';
import Particles from '@/components/Particles';
import { CTASection } from '@/components/CTASection';
import { TeamSlider } from '@/components/TeamSlider';


// --- DATA ---
const team = [
    { name: 'Aditya Tiwari', role: 'Founder & Managing Partner', image: '/assets/tiwari.jpg', linkedin: 'https://www.linkedin.com/in/aditya-tiwari759/', bio: 'He steers the comprehensive product vision, bridging the gap between high-level strategy and granular software design. His focus lies in optimizing user experience and maximizing digital visibility through advanced organic search strategies.' },
    { name: 'Aaditya Jaiswal', role: 'Founder & Managing Partner', image: '/assets/jaiswal.jpg', linkedin: 'https://www.linkedin.com/in/aaditya-jaiswal03/', bio: 'He drives the platform’s evolution by identifying new growth avenues and spearheading research into next-generation capabilities. His work ensures the system consistently pushes the boundaries of what real estate technology can achieve.' },
    { name: 'Priyanshu Soni', role: 'Co-Founder', image: '/assets/priyanshu2.png', linkedin: 'https://www.linkedin.com/in/priyanshu-soni-180219257/', bio: 'He engineers the core computational engine that powers the entire platform, building the robust infrastructure necessary for scale. He translates complex logic into the seamless, high-performance code that runs behind the scenes.' },
    { name: 'Ashish Nayak', role: 'Co-Founder', image: '/assets/ashish.jpg', linkedin: 'https://www.linkedin.com/in/ashishnayak-design/', bio: 'He crafts the structural and visual systems that users interact with daily, translating complex functionality into an intuitive interface. His focus is on maintaining the architectural integrity and fluidity of the user experience.' },
    { name: 'Ansh Kumar', role: 'Co-Founder', image: '/assets/ansh.jpg', linkedin: 'https://www.linkedin.com/in/ansh-kumar-ba1b06311/', bio: 'He ensures the system’s absolute reliability through rigorous deep-dive investigations and stress testing. His dedication to quality assurance guarantees that the platform operates without error under any condition.' },
    { name: 'Aniket Kumar', role: 'Co-Founder', image: '/assets/aniket.png', linkedin: 'https://www.linkedin.com/in/aniketkumar2328/', bio: 'He defines the company’s voice and strategic standing in the market, meticulously analyzing the competitive landscape. He is responsible for shaping a brand identity that resonates deeply with modern real estate professionals.' },
];

// --- Sub-component for Particles to fix hook order issue ---
type ParticleProps = {
    particle: { top: string; left: string; xStart: number; yStart: number };
    xTransform: MotionValue<number>;
};

const Particle: React.FC<ParticleProps> = ({ particle, xTransform }) => {
    const x = useTransform(xTransform, (v) => v * particle.xStart);
    const y = useTransform(xTransform, (v) => v * particle.yStart);

    return (
        <motion.div
            className="absolute w-1 h-1 bg-accent rounded-full"
            style={{
                top: particle.top,
                left: particle.left,
                x,
                y,
            }}
        />
    );
};


// --- PAGE SECTIONS ---

const HeroSection = () => (
    <section className="relative h-screen w-full flex flex-col items-center justify-center bg-background overflow-hidden">
        <div className="absolute inset-0 z-0">
            <Image
                src="https://images.unsplash.com/photo-1520330979108-7d66e04b35e5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwxOXx8YnVpbGRpbmdzfGVufDB8fHx8MTc2NjIzMDU4M3ww&ixlib=rb-4.1.0&q=80&w=1080"
                alt="Skyscrapers and buildings"
                fill
                className="object-cover opacity-20"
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
        <div className="relative z-10 text-center">
            <BlurIn
                word="THE OPERATING SYSTEM"
                className="text-4xl md:text-7xl font-bold text-foreground tracking-tighter"
            />
            <BlurIn
                word="FOR REAL ESTATE."
                className="text-4xl md:text-7xl font-bold text-accent tracking-tighter mt-2"
                delay={0.2}
            />
            <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1, duration: 1 }}
                className="mt-6 text-lg text-muted-foreground"
            >
                We organize the chaos.
            </motion.p>
        </div>
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.5, duration: 1 }}
            className="absolute bottom-10 flex flex-col items-center gap-2 text-foreground"
        >
            <span className="text-sm">Scroll to explore</span>
            <ArrowDown className="w-5 h-5 animate-bounce" />
        </motion.div>
    </section>
);


const OriginSection = () => {
    const targetRef = useRef<HTMLDivElement | null>(null);
    const { scrollYProgress } = useScroll({
        target: targetRef,
        offset: ['start end', 'end start'],
    });

    const [particles, setParticles] = useState<{ top: string; left: string; xStart: number; yStart: number }[]>([]);

    useEffect(() => {
        const newParticles = Array.from({ length: 200 }).map(() => ({
            top: `${Math.random() * 100}%`,
            left: `${Math.random() * 100}%`,
            xStart: (Math.random() - 0.5) * 800,
            yStart: (Math.random() - 0.5) * 800,
        }));
        setParticles(newParticles);
    }, []);

    const xTransform = useTransform(scrollYProgress, [0.1, 0.8], [1, 0]);
    const particleScale = useTransform(scrollYProgress, [0.1, 0.8], [1, 0]);
    const particleOpacity = useTransform(scrollYProgress, [0.75, 0.85], [1, 0]);
    const sphereScale = useTransform(scrollYProgress, [0.7, 0.95], [0, 1]);

    const textOpacity1 = useTransform(scrollYProgress, [0.05, 0.15, 0.35], [0, 1, 0]);
    const textOpacity2 = useTransform(scrollYProgress, [0.35, 0.45, 0.65], [0, 1, 0]);
    const textOpacity3 = useTransform(scrollYProgress, [0.65, 0.75, 0.95], [0, 1, 0]);


    return (
        <section ref={targetRef} className="relative h-[400vh] w-full bg-background text-foreground">
            <div className="sticky top-0 h-screen w-full flex flex-col lg:grid lg:grid-cols-2">
                <div className="relative flex flex-col items-center text-center lg:items-start lg:text-left justify-center h-1/2 lg:h-full">
                    <motion.div style={{ opacity: textOpacity1 }} className="absolute inset-0 flex flex-col items-center justify-center text-center lg:items-start lg:text-left p-8 lg:p-24">
                        <h2 className="text-4xl md:text-7xl font-bold mb-4">6 Minds, 1 Vision</h2>
                        <p className="text-xl md:text-2xl text-muted-foreground max-w-md">BrokBuddy began as six friends with a shared vision... to help real estate leaders make their lives easier.</p>
                    </motion.div>
                    <motion.div style={{ opacity: textOpacity2 }} className="absolute inset-0 flex flex-col items-center justify-center text-center lg:items-start lg:text-left p-8 lg:p-24">
                        <h2 className="text-4xl md:text-7xl font-bold mb-4">The Problem</h2>
                        <p className="text-xl md:text-2xl text-muted-foreground max-w-md">We saw an industry bogged down by manual data entry and fragmented tools—a world of digital chaos.</p>
                    </motion.div>
                    <motion.div style={{ opacity: textOpacity3 }} className="absolute inset-0 flex flex-col items-center justify-center text-center lg:items-start lg:text-left p-8 lg:p-24">
                        <h2 className="text-4xl md:text-7xl font-bold mb-4">The Solution</h2>
                        <p className="text-xl md:text-2xl text-muted-foreground max-w-md">So we built the solution—a single, intelligent platform that unifies all your tools and workflows.</p>
                    </motion.div>
                </div>
                <div className="relative h-1/2 lg:h-full w-full flex items-center justify-center">
                    <motion.div style={{ scale: sphereScale }} className="absolute w-48 h-48 md:w-64 md:h-64 rounded-full border-2 border-accent bg-accent/10 [filter:drop-shadow(0_0_25px_hsl(var(--accent)/0.5))]" />
                    <motion.div style={{ scale: particleScale, opacity: particleOpacity }} className="w-full h-full overflow-hidden">
                        {particles.map((particle, i) => (
                            <Particle key={i} particle={particle} xTransform={xTransform} />
                        ))}
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

const TeamSection = () => {
    return (
        <section className="relative w-full bg-background text-foreground py-24 flex flex-col items-center overflow-hidden">
            <div className="absolute inset-0 z-0 opacity-[0.07] pointer-events-none">
                <Particles
                    particleColors={['#1f5b9b']}
                    speed={0.05}
                    particleCount={200}
                    particleSpread={20}
                    particleBaseSize={2}
                />
            </div>

            <h2 className="text-4xl md:text-5xl font-bold text-center mb-8 z-10">Meet The Team</h2>

            <div className="w-full max-w-7xl mx-auto z-10">
                <TeamSlider team={team} />
            </div>
        </section>
    );
};


export default function AboutPage() {
    return (
        <div className="relative min-h-screen w-full overflow-clip">
            <div className="relative z-10 bg-background">
                <HeroSection />
                <OriginSection />
                <TeamSection />
                <CTASection />
            </div>
        </div>
    );
}
