const Footer = () => {
    return (
        <footer style={{
            padding: '2rem 0',
            borderTop: '1px solid var(--color-border)',
            textAlign: 'center',
            marginTop: '2rem',
            color: 'var(--color-text-dim)',
            fontSize: '0.9rem'
        }}>
            <div className="container">
                <p className="mono">© {new Date().getFullYear()} PRF System. Todos los sistemas operativos.</p>
            </div>
        </footer>
    );
};

export default Footer;
