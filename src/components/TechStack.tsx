import { Terminal, Code2, Database, Layout, Cpu, Globe, Server, Cloud } from 'lucide-react';
import styles from './TechStack.module.css';
import { FadeIn } from './FadeIn';
import { Marquee } from './Marquee';

const TechStack = () => {
    const row1 = [
        { icon: <Layout />, name: "React 19" },
        { icon: <Code2 />, name: "TypeScript" },
        { icon: <Globe />, name: "Next.js" },
        { icon: <Terminal />, name: "Node.js" },
        { icon: <Cpu />, name: "Python" },
        { icon: <Server />, name: "GoLang" },
        { icon: <Layout />, name: "Tailwind" },
        { icon: <Code2 />, name: "Framer Motion" },
    ];

    const row2 = [
        { icon: <Database />, name: "PostgreSQL" },
        { icon: <Cloud />, name: "AWS" },
        { icon: <Server />, name: "Docker" },
        { icon: <Terminal />, name: "Linux" },
        { icon: <Database />, name: "Redis" },
        { icon: <Cpu />, name: "TensorFlow" },
        { icon: <Cloud />, name: "Kubernetes" },
        { icon: <Database />, name: "MongoDB" },
    ];

    return (
        <section className={styles.section}>
            <div className={styles.container}>
                <FadeIn>
                    <h2 className="section-title mono">Sistema.Nucleo(Tecnologias)</h2>
                </FadeIn>

                <div className={styles.marqueeWrapper}>
                    <FadeIn delay={0.1} fullWidth>
                        <Marquee speed={30} direction="left">
                            {row1.map((tech, i) => (
                                <div key={i} className={styles.techItem}>
                                    <span className={styles.icon}>{tech.icon}</span>
                                    <span className={styles.name}>{tech.name}</span>
                                </div>
                            ))}
                        </Marquee>
                    </FadeIn>

                    <FadeIn delay={0.2} fullWidth>
                        <Marquee speed={35} direction="right">
                            {row2.map((tech, i) => (
                                <div key={i} className={styles.techItem}>
                                    <span className={styles.icon}>{tech.icon}</span>
                                    <span className={styles.name}>{tech.name}</span>
                                </div>
                            ))}
                        </Marquee>
                    </FadeIn>
                </div>
            </div>
        </section>
    );
};

export default TechStack;
