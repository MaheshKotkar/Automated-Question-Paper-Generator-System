import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

const AboutUs = () => {
    return (
        <div className="app-container">
            <Navbar />

            <div className="page-content animate-slide-up">
                {/* Hero Section */}
                <section style={{ textAlign: 'center', margin: '40px 0 80px' }}>
                    <div className="hero-content">
                        <h1 className="page-title text-gradient" style={{ fontSize: '56px', marginBottom: '20px' }}>About Question Paper Generator</h1>
                        <p className="page-subtitle" style={{ fontSize: '24px', maxWidth: '800px', margin: '0 auto' }}>
                            Transforming Education Through Intelligent Automation
                        </p>
                    </div>
                </section>

                {/* Mission Section */}
                <section style={{ marginBottom: '80px' }}>
                    <div className="glass-card" style={{ padding: '60px', textAlign: 'center' }}>
                        <h2 style={{ fontSize: '32px', marginBottom: '20px', color: 'var(--text-primary)' }}>Our Mission</h2>
                        <p style={{ fontSize: '18px', color: 'var(--text-secondary)', maxWidth: '900px', margin: '0 auto 40px', lineHeight: '1.8' }}>
                            To revolutionize the academic assessment process by providing educators with
                            a powerful, intelligent tool that eliminates manual effort while ensuring
                            fairness, balance, and academic integrity in examination systems.
                        </p>
                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '30px' }}>
                            <div style={{ padding: '20px' }}>
                                <div style={{ fontSize: '48px', fontWeight: '800', color: 'var(--primary-color)', marginBottom: '10px' }}>100%</div>
                                <div style={{ fontSize: '16px', fontWeight: '600', color: 'var(--text-secondary)' }}>Automated</div>
                            </div>
                            <div style={{ padding: '20px' }}>
                                <div style={{ fontSize: '48px', fontWeight: '800', color: 'var(--primary-color)', marginBottom: '10px' }}>0</div>
                                <div style={{ fontSize: '16px', fontWeight: '600', color: 'var(--text-secondary)' }}>Duplicates</div>
                            </div>
                            <div style={{ padding: '20px' }}>
                                <div style={{ fontSize: '48px', fontWeight: '800', color: 'var(--primary-color)', marginBottom: '10px' }}>∞</div>
                                <div style={{ fontSize: '16px', fontWeight: '600', color: 'var(--text-secondary)' }}>Combinations</div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* What We Do Section */}
                <section style={{ marginBottom: '80px' }}>
                    <div className="section-header" style={{ textAlign: 'center', marginBottom: '50px' }}>
                        <h2 style={{ fontSize: '36px', marginBottom: '10px' }}>What We Do</h2>
                        <p style={{ color: 'var(--text-secondary)', fontSize: '18px' }}>Simplifying Question Paper Creation</p>
                    </div>
                    <div className="dashboard-grid">
                        <div className="glass-card" style={{ textAlign: 'center' }}>
                            <div style={{ fontSize: '40px', marginBottom: '20px' }}>🎲</div>
                            <h3 style={{ fontSize: '20px', marginBottom: '10px' }}>Smart Random Selection</h3>
                            <p style={{ color: 'var(--text-secondary)' }}>Fisher-Yates shuffle algorithm ensures truly random question selection.</p>
                        </div>
                        <div className="glass-card" style={{ textAlign: 'center' }}>
                            <div style={{ fontSize: '40px', marginBottom: '20px' }}>⚖️</div>
                            <h3 style={{ fontSize: '20px', marginBottom: '10px' }}>Balanced Difficulty</h3>
                            <p style={{ color: 'var(--text-secondary)' }}>Customize difficulty percentages for perfectly balanced papers.</p>
                        </div>
                        <div className="glass-card" style={{ textAlign: 'center' }}>
                            <div style={{ fontSize: '40px', marginBottom: '20px' }}>🚫</div>
                            <h3 style={{ fontSize: '20px', marginBottom: '10px' }}>Duplicate Prevention</h3>
                            <p style={{ color: 'var(--text-secondary)' }}>Advanced tracking ensures no question appears twice.</p>
                        </div>
                        <div className="glass-card" style={{ textAlign: 'center' }}>
                            <div style={{ fontSize: '40px', marginBottom: '20px' }}>📄</div>
                            <h3 style={{ fontSize: '20px', marginBottom: '10px' }}>Instant PDF Export</h3>
                            <p style={{ color: 'var(--text-secondary)' }}>Generate professionally formatted PDFs instantly.</p>
                        </div>
                    </div>
                </section>
            </div>

            <Footer />
        </div>
    );
};

export default AboutUs;
