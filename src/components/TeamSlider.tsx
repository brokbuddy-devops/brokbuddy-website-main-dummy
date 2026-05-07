"use client";

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Image from 'next/image';
import { Linkedin } from 'lucide-react';

interface TeamMember {
    name: string;
    role: string;
    image: string;
    linkedin: string;
    bio: string;
}

interface TeamSliderProps {
    team: TeamMember[];
}

export const TeamSlider: React.FC<TeamSliderProps> = ({ team }) => {
    const [activeIndex, setActiveIndex] = useState(0);
    const [isExpanded, setIsExpanded] = useState(false);
    const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
    const [isClosingContent, setIsClosingContent] = useState(false);

    const getWrappedDistance = (index: number) => {
        let diff = index - activeIndex;
        if (diff > team.length / 2) diff -= team.length;
        if (diff < -team.length / 2) diff += team.length;
        return diff;
    };

    const handleNext = () => {
        setActiveIndex((prev) => (prev + 1) % team.length);
        setIsExpanded(false);
    };

    const handlePrev = () => {
        setActiveIndex((prev) => (prev - 1 + team.length) % team.length);
        setIsExpanded(false);
    };

    const handleClose = () => {
        // Step 1: fade out bio content
        setIsClosingContent(true);
        setTimeout(() => {
            // Step 2: collapse card and reset all state together
            setIsExpanded(false);
            setIsClosingContent(false);
        }, 180);
    };

    return (
        <div className="w-full max-w-7xl mx-auto px-1">
            {/* Desktop/Tablet Horizontal Accordion */}
            <div className="hidden lg:flex flex-row gap-4 h-[500px] w-full items-stretch">
                {team.map((member, index) => {
                    const isHovered = hoveredIndex === index;

                    return (
                        <motion.div
                            key={index}
                            layout
                            onHoverStart={() => setHoveredIndex(index)}
                            onHoverEnd={() => setHoveredIndex(null)}
                            className="relative rounded-3xl overflow-hidden cursor-pointer shadow-lg border border-white/10 transition-all duration-500 ease-[cubic-bezier(0.25,0.1,0.25,1)] group"
                            style={{
                                flexBasis: hoveredIndex === null ? "16.66%" : isHovered ? "40%" : "12%",
                            }}
                        >
                            <Image
                                src={member.image}
                                alt={member.name}
                                fill
                                className={`object-cover transition-transform duration-700 ${isHovered ? 'scale-110' : 'scale-100 grayscale hover:grayscale-0'}`}
                                sizes="(max-width: 1200px) 100vw, 33vw"
                            />
                            <div className={`absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent transition-opacity duration-500 ${isHovered ? 'opacity-100' : 'opacity-60'}`} />
                            <div className="absolute inset-0 p-6 flex flex-col justify-end">
                                <motion.div layout="position" className="mb-2 origin-bottom-left">
                                    <h3 className={`font-bold text-white transition-all duration-300 ${isHovered ? 'text-3xl' : 'text-xl'}`}>
                                        {member.name}
                                    </h3>
                                    <span className={`text-primary font-medium transition-all duration-300 ${isHovered ? 'text-lg' : 'text-sm'}`}>
                                        {member.role}
                                    </span>
                                </motion.div>
                                <AnimatePresence>
                                    {isHovered && (
                                        <motion.div
                                            initial={{ opacity: 0, height: 0 }}
                                            animate={{ opacity: 1, height: 'auto' }}
                                            exit={{ opacity: 0, height: 0 }}
                                            transition={{ duration: 0.3 }}
                                            className="overflow-hidden"
                                        >
                                            <p className="text-gray-300 text-sm mb-4 leading-relaxed">
                                                {member.bio}
                                            </p>
                                            <a
                                                href={member.linkedin}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="inline-flex items-center gap-2 text-white hover:text-primary transition-colors"
                                                onClick={(e) => e.stopPropagation()}
                                            >
                                                <Linkedin size={20} />
                                            </a>
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                            </div>
                        </motion.div>
                    );
                })}
            </div>

            {/* Mobile/Small Screen Circular Slider */}
            <div className="lg:hidden relative min-h-[750px] w-full flex flex-col items-center justify-center overflow-visible py-24 px-4">
                <div className="relative w-full h-full flex items-center justify-center">
                    {/*
                     * KEY FIX: No AnimatePresence wrapper here at all.
                     * AnimatePresence mode="wait" was the cause of the flash —
                     * it waits for the exiting element to finish before mounting
                     * the entering one, creating a visible gap.
                     *
                     * Instead, we render all nearby cards always and let
                     * framer-motion animate their x/opacity/scale simultaneously.
                     * Cards far away are simply not rendered (distance > 1).
                     */}
                    {team.map((member, index) => {
                        const isActive = activeIndex === index;
                        const distance = getWrappedDistance(index);
                        const isCurrentlyExpanded = isActive && isExpanded;

                        // While expanded, only render the active card
                        if (isExpanded && !isActive) return null;

                        // Only render cards within view range
                        if (Math.abs(distance) > 1) return null;

                        return (
                            <motion.div
                                key={index}
                                // No layoutId here — it conflicted with x-based positional animation
                                // causing the "snap to position then slide" flash
                                animate={{
                                    opacity: 1,
                                    scale: isCurrentlyExpanded ? 1 : isActive ? 1 : 0.88,
                                    x: isCurrentlyExpanded ? 0 : distance * 240,
                                    zIndex: isActive ? 40 : 10,
                                }}
                                // Use animate-only (no initial) so cards slide in from their
                                // current position rather than fading in from opacity: 0
                                initial={false}
                                transition={{
                                    duration: 0.42,
                                    ease: [0.25, 1, 0.5, 1],
                                }}
                                style={{
                                    position: 'absolute',
                                    maxWidth: isCurrentlyExpanded ? "100%" : "300px",
                                    width: "100%",
                                }}
                                drag={isCurrentlyExpanded ? false : "x"}
                                dragConstraints={{ left: 0, right: 0 }}
                                dragElastic={0.1}
                                onDragEnd={(_, info) => {
                                    if (info.offset.x > 70) handlePrev();
                                    else if (info.offset.x < -70) handleNext();
                                }}
                                onClick={() => {
                                    if (isActive) {
                                        if (isExpanded) {
                                            handleClose();
                                        } else {
                                            setIsExpanded(true);
                                        }
                                    } else {
                                        setActiveIndex(index);
                                        setIsExpanded(false);
                                    }
                                }}
                                className={`bg-zinc-900 overflow-hidden shadow-[0_30px_60px_-12px_rgba(0,0,0,0.7)] border border-white/5 cursor-grab active:cursor-grabbing ${isCurrentlyExpanded ? "rounded-[2rem]" : "rounded-[3rem]"
                                    }`}
                            >
                                {/* IMAGE */}
                                <motion.div
                                    className="relative w-full overflow-hidden"
                                    animate={{
                                        height: isCurrentlyExpanded ? 340 : 340,
                                    }}
                                    transition={{
                                        duration: 0.42,
                                        ease: [0.25, 1, 0.5, 1],
                                    }}
                                >
                                    <Image
                                        src={member.image}
                                        alt={member.name}
                                        fill
                                        className="object-cover"
                                        sizes="100vw"
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-zinc-900 via-zinc-900/10 to-transparent" />
                                </motion.div>

                                {/* CONTENT */}
                                <div className="p-2 text-white text-center">
                                    <h3
                                        className={`${isCurrentlyExpanded ? "text-3xl" : "text-2xl"
                                            } font-bold mb-1 tracking-tight transition-all duration-300`}
                                    >
                                        {member.name}
                                    </h3>

                                    <p className="text-primary font-medium mb-2 text-sm uppercase tracking-wider">
                                        {member.role}
                                    </p>

                                    {/* Tap hint */}
                                    {isActive && !isExpanded && (
                                        <motion.p
                                            initial={{ opacity: 0 }}
                                            animate={{ opacity: 0.4 }}
                                            className="text-[9px] uppercase tracking-[0.25em] mb-2 font-medium"
                                        >
                                            Tap to read bio
                                        </motion.p>
                                    )}

                                    {/* BIO */}
                                    <AnimatePresence>
                                        {isCurrentlyExpanded && !isClosingContent && (
                                            <motion.div
                                                key="bio"
                                                initial={{ opacity: 0, y: 20 }}
                                                animate={{ opacity: 1, y: 0 }}
                                                exit={{ opacity: 0, y: 10 }}
                                                transition={{ duration: 0.18, ease: "easeOut" }}
                                            >
                                                <div className="w-10 h-0.5 bg-primary/20 mx-auto mb-4 rounded-full" />
                                                <p className="text-gray-400 text-sm leading-relaxed mb-6 px-3">
                                                    {member.bio}
                                                </p>
                                                <a
                                                    href={member.linkedin}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    onClick={(e) => e.stopPropagation()}
                                                    className="inline-flex items-center gap-2 py-2.5 px-6 bg-white/5 hover:bg-white/10 rounded-full text-white transition-all text-sm font-medium border border-white/10 active:scale-95"
                                                >
                                                    <Linkedin size={18} className="text-primary" />
                                                    <span>LinkedIn Profile</span>
                                                </a>
                                            </motion.div>
                                        )}
                                    </AnimatePresence>
                                </div>
                            </motion.div>
                        );
                    })}
                </div>

                {/* DOTS */}
                <AnimatePresence>
                    {!isExpanded && (
                        <motion.div
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: 10 }}
                            className="absolute bottom-0 flex gap-2.5 items-center"
                        >
                            {team.map((_, i) => (
                                <button
                                    key={i}
                                    onClick={() => setActiveIndex(i)}
                                    className={`rounded-full transition-all border border-primary duration-500 ${activeIndex === i
                                        ? "w-10 h-1.5 bg-primary shadow-[0_0_12px_hsl(var(--primary)/0.45)]"
                                        : "w-2 h-1.5 bg-white/10 hover:bg-white/30"
                                        }`}
                                />
                            ))}
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
        </div>
    );
};
