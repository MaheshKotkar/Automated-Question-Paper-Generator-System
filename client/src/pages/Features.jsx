import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

const Features = () => {
    const featuresList = [
        {
            icon: '🎲',
            title: 'Smart Random Selection',
            description: 'Advanced Fisher-Yates shuffle algorithm ensures truly random question selection without bias.'
        },
        {
            icon: '⚖️',
            title: 'Balanced Difficulty',
            description: 'Customize difficulty percentages (Easy, Medium, Hard) for perfectly balanced exam papers.'
        },
        {
            icon: '🚫',
            title: 'Duplicate Prevention',
            description: 'Intelligent tracking system ensures no question appears twice in the same paper.'
        },
        {
            icon: '📄',
            title: 'Instant PDF Export',
            description: 'Generate professionally formatted PDFs instantly with proper formatting and styling.'
        },
        {
            icon: '📊',
            title: 'Question Bank Management',
            description: 'Organize and manage thousands of questions by subject, chapter, and difficulty level.'
        },
        {
            icon: '🔐',
            title: 'Secure Authentication',
            description: 'Role-based access control ensures only authorized users can generate question papers.'
        },
        {
            icon: '⏱️',
            title: 'Time-Saving Automation',
            description: 'Create exam papers in seconds instead of hours, reducing manual effort by up to 90%.'
        },
        {
            icon: '📈',
            title: 'Paper History & Analytics',
            description: 'Track all generated papers with detailed history and performance analytics.'
        },
        {
            icon: '🎯',
            title: 'Custom Marking Schemes',
            description: 'Set custom marks and scoring rules for each question type and difficulty level.'
        }
    ];

    return (
        <div className="app-container">
            <Navbar />

            <div className="page-content animate-slide-up">
                {/* Hero Section */}
                <section style={{ textAlign: 'center', margin: '40px 0 80px' }}>
                    <div className="hero-content">
                        <h1 className="page-title text-gradient" style={{ fontSize: '56px', marginBottom: '20px' }}>
                            Powerful Features
                        </h1>
                        <p className="page-subtitle" style={{ fontSize: '24px', maxWidth: '800px', margin: '0 auto' }}>
                            Everything You Need to Create Perfect Exam Papers
                        </p>
                    </div>
                </section>

                {/* Features Grid */}
                <section style={{ marginBottom: '80px' }}>
                    <div className="section-header" style={{ textAlign: 'center', marginBottom: '50px' }}>
                        <h2 style={{ fontSize: '36px', marginBottom: '10px' }}>Comprehensive Features</h2>
                        <p style={{ color: 'var(--text-secondary)', fontSize: '18px' }}>Designed for educators and institutions</p>
                    </div>

                    <div className="dashboard-grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))' }}>
                        {featuresList.map((feature, index) => (
                            <div key={index} className="glass-card" style={{ textAlign: 'center', transition: 'transform 0.3s ease' }}>
                                <div style={{ fontSize: '48px', marginBottom: '15px' }}>{feature.icon}</div>
                                <h3 style={{ fontSize: '20px', marginBottom: '10px', color: 'var(--text-primary)' }}>
                                    {feature.title}
                                </h3>
                                <p style={{ color: 'var(--text-secondary)', lineHeight: '1.6' }}>
                                    {feature.description}
                                </p>
                            </div>
                        ))}
                    </div>
                </section>

                {/* Key Benefits Section */}
                <section style={{ marginBottom: '80px' }}>
                    <div className="glass-card" style={{ padding: '60px' }}>
                        <h2 style={{ fontSize: '32px', marginBottom: '40px', textAlign: 'center', color: 'var(--text-primary)' }}>
                            Why Choose Question Paper Generator?
                        </h2>
                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '30px' }}>
                            <div>
                                <h3 style={{ fontSize: '20px', marginBottom: '15px', color: 'var(--primary-color)' }}>⚡ Lightning Fast</h3>
                                <p style={{ color: 'var(--text-secondary)', lineHeight: '1.8' }}>
                                    Generate complete exam papers in just seconds, not hours. Automate your entire workflow.
                                </p>
                            </div>
                            <div>
                                <h3 style={{ fontSize: '20px', marginBottom: '15px', color: 'var(--primary-color)' }}>🎓 Academically Sound</h3>
                                <p style={{ color: 'var(--text-secondary)', lineHeight: '1.8' }}>
                                    Maintain academic integrity with fair distribution of questions and difficulty levels.
                                </p>
                            </div>
                            <div>
                                <h3 style={{ fontSize: '20px', marginBottom: '15px', color: 'var(--primary-color)' }}>🔄 Unlimited Variations</h3>
                                <p style={{ color: 'var(--text-secondary)', lineHeight: '1.8' }}>
                                    Create infinite unique question paper combinations from the same question bank.
                                </p>
                            </div>
                            <div>
                                <h3 style={{ fontSize: '20px', marginBottom: '15px', color: 'var(--primary-color)' }}>📱 Easy to Use</h3>
                                <p style={{ color: 'var(--text-secondary)', lineHeight: '1.8' }}>
                                    Intuitive interface requires no technical knowledge. Works for everyone.
                                </p>
                            </div>
                            <div>
                                <h3 style={{ fontSize: '20px', marginBottom: '15px', color: 'var(--primary-color)' }}>💾 Cloud-Based</h3>
                                <p style={{ color: 'var(--text-secondary)', lineHeight: '1.8' }}>
                                    Access from anywhere, anytime. Secure cloud storage for all your papers.
                                </p>
                            </div>
                            <div>
                                <h3 style={{ fontSize: '20px', marginBottom: '15px', color: 'var(--primary-color)' }}>🛡️ Secure & Reliable</h3>
                                <p style={{ color: 'var(--text-secondary)', lineHeight: '1.8' }}>
                                    Enterprise-grade security ensures your data is always protected and backed up.
                                </p>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Stats Section */}
                <section style={{ marginBottom: '80px' }}>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '30px', textAlign: 'center' }}>
                        <div className="glass-card" style={{ padding: '40px 20px' }}>
                            <div style={{ fontSize: '48px', fontWeight: '800', color: 'var(--primary-color)', marginBottom: '10px' }}>90%</div>
                            <div style={{ fontSize: '16px', fontWeight: '600', color: 'var(--text-secondary)' }}>Time Saved</div>
                            <p style={{ color: 'var(--text-secondary)', marginTop: '10px' }}>Compared to manual creation</p>
                        </div>
                        <div className="glass-card" style={{ padding: '40px 20px' }}>
                            <div style={{ fontSize: '48px', fontWeight: '800', color: 'var(--primary-color)', marginBottom: '10px' }}>∞</div>
                            <div style={{ fontSize: '16px', fontWeight: '600', color: 'var(--text-secondary)' }}>Combinations</div>
                            <p style={{ color: 'var(--text-secondary)', marginTop: '10px' }}>Unique paper variations possible</p>
                        </div>
                        <div className="glass-card" style={{ padding: '40px 20px' }}>
                            <div style={{ fontSize: '48px', fontWeight: '800', color: 'var(--primary-color)', marginBottom: '10px' }}>100%</div>
                            <div style={{ fontSize: '16px', fontWeight: '600', color: 'var(--text-secondary)' }}>Bias-Free</div>
                            <p style={{ color: 'var(--text-secondary)', marginTop: '10px' }}>Truly random selection algorithm</p>
                        </div>
                    </div>
                </section>
            </div>

            <Footer />
        </div>
    );
};

export default Features;
