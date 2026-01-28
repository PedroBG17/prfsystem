import type { ReactNode } from 'react';
import styles from './Marquee.module.css';

interface MarqueeProps {
    children: ReactNode;
    direction?: 'left' | 'right';
    speed?: number; // Duration in seconds
    className?: string;
}

export const Marquee = ({
    children,
    direction = 'left',
    speed = 20,
    className = ""
}: MarqueeProps) => {
    return (
        <div className={`${styles.marqueeContainer} ${className}`}>
            <div
                className={styles.marqueeContent}
                style={{
                    animationDuration: `${speed}s`,
                    animationDirection: direction === 'right' ? 'reverse' : 'normal'
                }}
            >
                {children}
                {/* Duplicate content for seamless loop */}
                <div aria-hidden="true" className={styles.clone}>
                    {children}
                </div>
            </div>
        </div>
    );
};
