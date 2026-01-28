import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import styles from './WelcomeScreen.module.css';

interface WelcomeScreenProps {
    onComplete: () => void;
}

export const WelcomeScreen = ({ onComplete }: WelcomeScreenProps) => {
    const [scrolled, setScrolled] = useState(false);

    const handleInteraction = useCallback(() => {
        if (!scrolled) {
            setScrolled(true);
            setTimeout(onComplete, 1500);
        }
    }, [scrolled, onComplete]);

    useEffect(() => {
        const handleWheel = (e: WheelEvent) => {
            if (e.deltaY > 0) {
                handleInteraction();
            }
        };

        window.addEventListener('wheel', handleWheel);
        return () => window.removeEventListener('wheel', handleWheel);
    }, [handleInteraction]);

    return (
        <AnimatePresence>
            {!scrolled && (
                <motion.div
                    className={styles.container}
                    onClick={handleInteraction}
                    initial={{ opacity: 1 }}
                    exit={{
                        opacity: 0,
                        transform: "perspective(1000px) rotateX(90deg) scale(1.5)",
                        filter: "blur(20px)",
                        pointerEvents: "none"
                    }}
                    transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
                >
                    <div className={styles.content}>
                        <motion.h1
                            className={styles.logo}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.5, duration: 0.8 }}
                        >
                            PRF.SYSTEM
                        </motion.h1>
                        <motion.div
                            className={styles.scrollHint}
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: 1.5, duration: 1 }}
                        >
                            <div className={styles.mouse}>
                                <div className={styles.wheel}></div>
                            </div>
                            <span>SCROLL OR CLICK TO ENTER</span>
                        </motion.div>
                    </div>

                    {/* Mirror/Reflection Effect */}
                    <div className={styles.reflection}></div>
                </motion.div>
            )}
        </AnimatePresence>
    );
};
