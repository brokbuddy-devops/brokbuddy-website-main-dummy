
"use client";

import { useEffect, useRef } from 'react';
import { animate } from 'framer-motion';

export const CountUp = ({ end, duration = 1.5 }: { end: number, duration?: number }) => {
    const ref = useRef<HTMLSpanElement>(null);

    useEffect(() => {
        const node = ref.current;
        if (!node) return;

        const controls = animate(0, end, {
            duration,
            onUpdate(value) {
                node.textContent = Math.round(value).toLocaleString();
            }
        });

        return () => controls.stop();
    }, [end, duration]);

    return <span ref={ref} />;
};
