
"use client";

import React, { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { cn } from '@/lib/utils';
import { ArrowDown } from 'lucide-react';

type ClusterState = 'idle' | 'spinning' | 'formingArrow' | 'arrowVisible' | 'dissolving';

interface ThinkingClusterProps {
    state: 'idle' | 'materializing' | 'processing' | 'arrived' | 'dissolving';
    isScrolling: boolean;
}

const Polyhedron: React.FC<{ progress: number }> = ({ progress }) => {
    const groupRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (!groupRef.current) return;
        gsap.to(groupRef.current, {
            rotateY: 360,
            duration: 10,
            repeat: -1,
            ease: 'none'
        });
    }, []);

    const faces = Array.from({ length: 6 }); // Cube
    const size = 12;

    return (
        <div ref={groupRef} className="relative w-full h-full" style={{ transformStyle: 'preserve-3d' }}>
            {faces.map((_, i) => {
                const rotationAndPosition = [
                    `rotateY(0deg) translateZ(${size}px)`,
                    `rotateY(90deg) translateZ(${size}px)`,
                    `rotateY(180deg) translateZ(${size}px)`,
                    `rotateY(-90deg) translateZ(${size}px)`,
                    `rotateX(90deg) translateZ(${size}px)`,
                    `rotateX(-90deg) translateZ(${size}px)`,
                ];
                return (
                    <div
                        key={i}
                        className="absolute w-full h-full border border-primary/50 bg-primary/10"
                        style={{
                            width: `${size * 2}px`,
                            height: `${size * 2}px`,
                            top: `calc(50% - ${size}px)`,
                            left: `calc(50% - ${size}px)`,
                            transform: rotationAndPosition[i],
                            opacity: 0.5,
                        }}
                    />
                );
            })}
        </div>
    );
};

export const ThinkingCluster: React.FC<ThinkingClusterProps> = ({ state, isScrolling }) => {
    const containerRef = useRef<HTMLDivElement>(null);
    const timelineRef = useRef<gsap.core.Timeline | null>(null);
    const [internalState, setInternalState] = useState<ClusterState>('idle');

    useEffect(() => {
        if (state === 'materializing' || state === 'processing') setInternalState('spinning');
        if (state === 'arrived') setInternalState('formingArrow');
        if (state === 'dissolving') setInternalState('dissolving');
        if (state === 'idle') setInternalState('idle');
    }, [state]);

    useEffect(() => {
        if (!containerRef.current) return;
        const tl = timelineRef.current = gsap.timeline();
        const polyhedron = containerRef.current.querySelector('.polyhedron');
        const arrow = containerRef.current.querySelector('.arrow');

        switch (internalState) {
            case 'idle':
                tl.set([polyhedron, arrow], { scale: 0, opacity: 0, display: 'none' });
                break;
            case 'spinning':
                tl.set(arrow, { display: 'none' })
                  .to(polyhedron, { scale: 1, opacity: 1, display: 'block', duration: 0.5, ease: 'back.out(1.7)' });
                break;
            case 'formingArrow':
                 tl.to(polyhedron, { scale: 0, opacity: 0, duration: 0.3, ease: 'power2.in' })
                   .set(polyhedron, { display: 'none' })
                   .set(arrow, { display: 'flex', scale: 0, opacity: 0 })
                   .to(arrow, { scale: 1, opacity: 1, duration: 0.5, ease: 'elastic.out(1, 0.7)' });
                break;
            case 'dissolving':
                 tl.to(arrow, { scale: 0, opacity: 0, duration: 0.3, ease: 'power2.in' });
                break;
        }

        return () => {
             if (timelineRef.current) {
                timelineRef.current.kill();
            }
        };
    }, [internalState]);
    
    useEffect(() => {
        if(isScrolling && internalState === 'spinning' && containerRef.current) {
            gsap.to(containerRef.current, {
                scale: 1.1,
                duration: 0.1,
                yoyo: true,
                repeat: 1
            });
        }
    }, [isScrolling, internalState]);

    return (
        <div ref={containerRef} className="relative w-8 h-8 shrink-0">
             <div className="polyhedron absolute inset-0">
                <Polyhedron progress={0} />
            </div>
            <div className="arrow absolute inset-0 hidden items-center justify-center">
                 <ArrowDown className="w-8 h-8 text-accent" />
            </div>
        </div>
    );
};
