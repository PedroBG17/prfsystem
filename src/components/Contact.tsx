import { Mail, MapPin, Send } from 'lucide-react';
import styles from './Contact.module.css';
import { FadeIn } from './FadeIn';

const Contact = () => {
    return (
        <section id="contact" className={styles.section}>
            <div className="container">
                <FadeIn>
                    <h2 className="section-title mono">Sistema.Conectar()</h2>
                </FadeIn>

                <div className={styles.content}>
                    <FadeIn className={styles.info} delay={0}>
                        <h3>Iniciemos un Proyecto</h3>
                        <p>¿Tienes una idea innovadora o necesitas escalar tu arquitectura actual? Hablemos de cómo la tecnología puede potenciar tu visión.</p>

                        <div className={styles.contactItem}>
                            <Mail className={styles.icon} />
                            <div>
                                <span>Email</span>
                                <a href="mailto:contact@prfsystem.dev" className={styles.link}>contact@prfsystem.dev</a>
                            </div>
                        </div>

                        <div className={styles.contactItem}>
                            <MapPin className={styles.icon} />
                            <div>
                                <span>Ubicación</span>
                                <p>Talara / Piura</p>
                            </div>
                        </div>
                    </FadeIn>

                    <FadeIn className={styles.formWrapper} delay={0.2}>
                        <form className={styles.form} onSubmit={(e) => e.preventDefault()}>
                            <div className={styles.formGroup}>
                                <label>Nombre</label>
                                <input type="text" placeholder="Tu nombre" />
                            </div>
                            <div className={styles.formGroup}>
                                <label>Email</label>
                                <input type="email" placeholder="tu@email.com" />
                            </div>
                            <div className={styles.formGroup}>
                                <label>Mensaje</label>
                                <textarea rows={4} placeholder="Detalles del proyecto..."></textarea>
                            </div>
                            <button type="submit" className={styles.submitBtn}>
                                Enviar Mensaje <Send size={18} />
                            </button>
                        </form>
                    </FadeIn>
                </div>
            </div>
        </section>
    );
};

export default Contact;
