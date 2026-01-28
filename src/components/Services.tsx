import { motion, useMotionTemplate, useMotionValue } from 'framer-motion';
import { Server, Globe, Smartphone, Cloud, Database, ShieldCheck, Network, Brain } from 'lucide-react';
import type { ReactNode } from 'react';
import styles from './Services.module.css';
import { FadeIn } from './FadeIn';

interface Service {
    title: string;
    description: string;
    icon: ReactNode;
    features?: string[];
    stats?: string[];
    className?: string;
}

const ServiceCard = ({ service, className }: { service: Service, className?: string }) => {
    const mouseX = useMotionValue(0);
    const mouseY = useMotionValue(0);

    function handleMouseMove({ currentTarget, clientX, clientY }: React.MouseEvent) {
        const { left, top } = currentTarget.getBoundingClientRect();
        mouseX.set(clientX - left);
        mouseY.set(clientY - top);
    }

    return (
        <FadeIn delay={0.1} className={`${styles.card} ${className || ''}`}>
            <motion.div
                className={styles.cardInner}
                onMouseMove={handleMouseMove}
                whileHover={{ scale: 1.02 }}
                initial={{ backgroundColor: "rgba(30, 41, 59, 0.4)" }}
                whileTap={{ scale: 0.98 }}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
            >
                <motion.div
                    className={styles.glow}
                    style={{
                        background: useMotionTemplate`radial-gradient(650px circle at ${mouseX}px ${mouseY}px, rgba(56, 189, 248, 0.15), transparent 80%)`
                    }}
                />

                <div className={styles.iconBox}>
                    {service.icon}
                </div>
                <h3>{service.title}</h3>
                <p>{service.description}</p>
                {service.features && (
                    <ul className={styles.featureList}>
                        {service.features.map((feature: string, i: number) => (
                            <li key={i}>{feature}</li>
                        ))}
                    </ul>
                )}
                {service.stats && (
                    <div className={styles.contactRow}>
                        <div className={styles.miniStats}>
                            {service.stats.map((stat: string, i: number) => (
                                <span key={i} className="mono">{stat}</span>
                            ))}
                        </div>
                    </div>
                )}
            </motion.div>
        </FadeIn>
    );
};

const Services = () => {
    const services = [
        {
            title: "Sistemas Potenciados por IA",
            description: "Integramos inteligencia artificial y aprendizaje automático en el núcleo de su negocio.",
            icon: <Brain size={32} />,
            features: ["Modelos de LLM Personalizados", "Visión por Computadora", "Análisis Predictivo de Datos"],
            className: styles.large
        },
        {
            title: "Apps Móviles Multiplataforma",
            description: "Desarrollo nativo para iOS y Android con integración de IA en el dispositivo.",
            icon: <Smartphone size={28} />,
            stats: ["IOS / ANDROID", "REACT NATIVE / FLUTTER"],
            className: styles.wide
        },
        {
            title: "Servicios en la Nube",
            description: "Arquitecturas serverless y microservicios escalables en AWS, Azure y Google Cloud.",
            icon: <Cloud size={28} />,
        },
        {
            title: "APIs RESTful",
            description: "Diseño de interfaces de programación seguras y documentadas para interconexión de sistemas.",
            icon: <Network size={28} />,
        },
        {
            title: "Ciberseguridad",
            description: "Protección de datos empresariales, encriptación de extremo a extremo y auditoría de seguridad.",
            icon: <ShieldCheck size={28} />,
        },
        {
            title: "Web Apps Modernas",
            description: "Plataformas web progresivas (PWA) con interfaces ricas y experiencia de usuario superior.",
            icon: <Globe size={28} />,
        },
        {
            title: "Ingeniería de Datos",
            description: "Bases de datos SQL/NoSQL optimizadas para alto rendimiento y big data.",
            icon: <Database size={28} />,
        },
        {
            title: "Software Empresarial",
            description: "Soluciones a medida para la gestión integral de recursos y procesos corporativos.",
            icon: <Server size={28} />,
        }
    ];

    return (
        <section id="services" className={styles.section}>
            <div className="container">
                <FadeIn>
                    <h2 className="section-title mono">Sistema.Capacidades</h2>
                </FadeIn>

                <div className={styles.grid}>
                    {services.map((service, index) => (
                        <ServiceCard key={index} service={service} className={service.className} />
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Services;
