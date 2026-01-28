import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import type { ReactNode } from 'react';

interface FadeInProps {
    children: ReactNode;
    delay?: number;
    direction?: 'up' | 'down' | 'left' | 'right' | 'none';
    className?: string;
    fullWidth?: boolean;
}

export const FadeIn = ({
    children,
    delay = 0,
    direction = 'up',
    className = "",
    fullWidth = false
}: FadeInProps) => {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: "-50px" });

    const getDirectionOffset = () => {
        switch (direction) {
            case 'up': return { y: 40, x: 0 };
            case 'down': return { y: -40, x: 0 };
            case 'left': return { x: 40, y: 0 };
            case 'right': return { x: -40, y: 0 };
            case 'none': return { x: 0, y: 0 };
            default: return { y: 0, x: 0 };
        }
    };

    const initial = {
        opacity: 0,
        ...getDirectionOffset(),
        filter: "blur(10px)"
    };

    const animate = {
        opacity: 1,
        x: 0,
        y: 0,
        filter: "blur(0px)"
    };

    return (
        <div ref={ref} style={{ width: fullWidth ? '100%' : 'auto' }} className={className}>
            <motion.div
                initial={initial}
                animate={isInView ? animate : initial}
                transition={{
                    duration: 0.8,
                    delay: delay,
                    ease: [0.21, 0.47, 0.32, 0.98] // Spring-like ease
                }}
            >
                {children}
            </motion.div>
        </div>
    );
};
