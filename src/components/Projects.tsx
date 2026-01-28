import { Folder } from 'lucide-react';
import styles from './Projects.module.css';
import erpImg from '../assets/erp.png';
import ecoImg from '../assets/eco.png';
import raImg from '../assets/ra.png';
import bancoImg from '../assets/banco.png';
import reportesImg from '../assets/reportes.png';
import invImg from '../assets/inv.png';
import { FadeIn } from './FadeIn';

const projects = [
    {
        title: "Sistema ERP Corporativo",
        description: "Plataforma integral de gestión de recursos empresariales, optimizando finanzas, inventarios y recursos humanos en tiempo real.",
        tech: ["React", "Node.js", "PostgreSQL", "Docker"],
        image: `url(${erpImg})`,
        isGradient: false
    },
    {
        title: "Sistema Laboratorio MINSA Talara",
        description: "Automatización de reportes epidemiológicos con dashboard en tiempo real y chatbot IA para consultas. Entrega de resultados vía WhatsApp y Email.",
        tech: ["Python", "FastAPI", "React", "WhatsApp API", "Pandas"],
        image: `url(${reportesImg})`,
        isGradient: false
    },
    {
        title: "App de Inventario Flutter",
        description: "Aplicación móvil multiplataforma para control de stock con escaneo de códigos QR y sincronización offline-first.",
        tech: ["Flutter", "Dart", "Firebase", "State Management"],
        image: `url(${invImg})`,
        isGradient: false
    },
    {
        title: "Dashboard FinTech",
        description: "Visualización avanzada de datos financieros con gráficos interactivos y predicción de tendencias mediante IA.",
        tech: ["Next.js", "D3.js", "TensorFlow", "AWS"],
        image: `url(${bancoImg})`,
        isGradient: false
    },
    {
        title: "Microservicios E-Commerce",
        description: "Arquitectura distribuida de alto rendimiento para ventas online masivas con pasarela de pagos segura y análisis de usuarios.",
        tech: ["GoLang", "gRPC", "Kubernetes", "Redis"],
        image: `url(${ecoImg})`,
        isGradient: false
    },
    {
        title: "Visión Aumentada Industrial (RA)",
        description: "Solución de realidad aumentada para mantenimiento industrial, superponiendo datos telemétricos sobre maquinaria física.",
        tech: ["Unity", "C#", "ARCore", "IoT MQTT"],
        image: `url(${raImg})`,
        isGradient: false
    }
];

const Projects = () => {
    return (
        <section id="portfolio" className={styles.section}>
            <div className="container">
                <FadeIn>
                    <h2 className="section-title mono">Sistema.Log(Proyectos)</h2>
                </FadeIn>

                <div className={styles.grid}>
                    {projects.map((project, index) => (
                        <FadeIn key={index} delay={(index % 3) * 0.1} className={styles.cardWrapper}>
                            <article className={styles.card}>
                                <div
                                    className={styles.imagePlaceholder}
                                    style={{
                                        backgroundImage: project.image,
                                        backgroundSize: project.isGradient ? 'cover' : 'contain',
                                        backgroundRepeat: 'no-repeat',
                                        backgroundPosition: 'center',
                                        backgroundColor: '#1e293b'
                                    }}
                                >
                                    {project.isGradient && <Folder size={48} className={styles.folderIcon} />}
                                    <div className={styles.overlay}></div>
                                </div>

                                <div className={styles.content}>
                                    <h3 className={styles.title}>{project.title}</h3>
                                    <p className={styles.description}>{project.description}</p>

                                    <div className={styles.techStack}>
                                        {project.tech.map((t, i) => (
                                            <span key={i} className="mono">{t}</span>
                                        ))}
                                    </div>

                                    { /* Buttons hidden by request */}
                                </div>
                            </article>
                        </FadeIn>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Projects;
