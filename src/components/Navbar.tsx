import { useState, useEffect } from 'react';
import styles from './Navbar.module.css';
import { Menu, X, Code2 } from 'lucide-react';

const Navbar = () => {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 50);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <nav className={`${styles.navbar} ${isScrolled ? styles.scrolled : ''}`}>
            <div className="container">
                <div className={styles.navContent}>
                    <a href="#" className={styles.logo}>
                        <Code2 size={28} className={styles.logoIcon} />
                        <span className="mono">PRF.SYSTEM</span>
                    </a>

                    <div className={`${styles.navLinks} ${isMobileMenuOpen ? styles.mobileOpen : ''}`}>
                        <a href="#services" onClick={() => setIsMobileMenuOpen(false)}>Servicios</a>
                        <a href="#portfolio" onClick={() => setIsMobileMenuOpen(false)}>Proyectos</a>
                        <a href="#tech" onClick={() => setIsMobileMenuOpen(false)}>Tecnologías</a>
                        <a href="#contact" className="btn btn-primary" onClick={() => setIsMobileMenuOpen(false)}>
                            Iniciar Contacto
                        </a>
                    </div>

                    <button
                        className={styles.mobileToggle}
                        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                    >
                        {isMobileMenuOpen ? <X /> : <Menu />}
                    </button>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
