import { ArrowRight, Command } from 'lucide-react';
import { motion } from 'framer-motion';
import styles from './Hero.module.css';
import { FadeIn } from './FadeIn';

const Hero = () => {
    return (
        <section id="home" className={styles.hero}>
            <div className={`container ${styles.container}`}>
                <div className={styles.content}>
                    <div className={styles.textWrapper}>
                        <FadeIn delay={0}>
                            <div className={styles.badge}>
                                <span className={styles.badgeDot}></span>
                                Disponible para Proyectos
                            </div>
                        </FadeIn>

                        <FadeIn delay={0.1}>
                            <h1 className={styles.title}>
                                Arquitecto <br />
                                <span className={styles.gradientText}>Digital</span> & Full Stack
                            </h1>
                        </FadeIn>

                        <FadeIn delay={0.2}>
                            <p className={styles.description}>
                                Transformo ideas complejas en sistemas robustos y estéticos.
                                <br />Especializado en React, Node.js y Arquitectura Cloud.
                            </p>
                        </FadeIn>

                        <FadeIn delay={0.3}>
                            <div className={styles.actions}>
                                <a href="#projects" className={styles.primaryBtn}>
                                    Ver Proyectos <ArrowRight size={20} />
                                </a>
                                <a href="#contact" className={styles.secondaryBtn}>
                                    Contactar
                                </a>
                            </div>
                        </FadeIn>
                    </div>

                    <div className={styles.visualContent}>
                        <motion.div
                            className={styles.terminalWindow}
                            initial={{ transform: "perspective(1000px) rotateY(-5deg) rotateX(2deg)" }}
                            whileHover={{
                                transform: "perspective(1000px) rotateY(0deg) rotateX(0deg) scale(1.02)",
                                boxShadow: "0 25px 60px -12px rgba(56, 189, 248, 0.3)"
                            }}
                            animate={{
                                y: [0, -10, 0],
                                rotateX: [2, 4, 2],
                                rotateY: [-5, -2, -5]
                            }}
                            transition={{
                                y: { duration: 6, repeat: Infinity, ease: "easeInOut" },
                                rotateX: { duration: 7, repeat: Infinity, ease: "easeInOut" },
                                rotateY: { duration: 8, repeat: Infinity, ease: "easeInOut" },
                                default: { duration: 0.4 }
                            }}
                        >
                            <div className={styles.terminalHeader}>
                                <div className={styles.dots}>
                                    <span></span><span></span><span></span>
                                </div>
                                <div className={styles.addressBar}>
                                    <Command size={14} /> pedro@dev:~/portfolio
                                </div>
                            </div>
                            <div className={styles.terminalBody}>
                                <div className={styles.codeLine}>
                                    <span className={styles.purple}>const</span> <span className={styles.blue}>architect</span> = <span className={styles.yellow}>new</span> <span className={styles.green}>Dev</span>({'{'}
                                </div>
                                <div className={styles.codeLineIndent}>
                                    name: <span className={styles.orange}>"Pedro Benito"</span>,
                                </div>
                                <div className={styles.codeLineIndent}>
                                    role: <span className={styles.orange}>"Full Stack Architect"</span>,
                                </div>
                                <div className={styles.codeLineIndent}>
                                    location: <span className={styles.orange}>"Talara / Piura"</span>,
                                </div>
                                <div className={styles.codeLineIndent}>
                                    skills: [<span className={styles.orange}>"React"</span>, <span className={styles.orange}>"Node"</span>, <span className={styles.orange}>"Cloud"</span>]
                                </div>
                                <div className={styles.codeLine}>{'}'});</div>
                                <div className={styles.codeLine}>
                                    <span className={styles.purple}>await</span> architect.<span className={styles.blue}>buildFuture</span>();
                                    <span className={styles.cursor}>_</span>
                                </div>
                            </div>
                        </motion.div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Hero;
