import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

const HowItWorks = () => {
    const steps = [
        {
            number: '1',
            title: 'Create Your Question Bank',
            description: 'Start by organizing your questions into subjects and chapters. Upload or manually add questions with difficulty levels and marks.',
            icon: '📚'
        },
        {
            number: '2',
            title: 'Configure Settings',
            description: 'Set your preferences: total marks, question distribution, difficulty percentages, and custom rules for question selection.',
            icon: '⚙️'
        },
        {
            number: '3',
            title: 'Generate Paper',
            description: 'Click generate and let our algorithm randomly select questions based on your criteria, ensuring fairness and variety.',
            icon: '✨'
        },
        {
            number: '4',
            title: 'Review & Preview',
            description: 'Preview the generated paper, check formatting, and make any last-minute adjustments before finalizing.',
            icon: '👁️'
        },
        {
            number: '5',
            title: 'Export & Save',
            description: 'Export your paper as PDF with professional formatting. Save it for later use or print immediately.',
            icon: '📄'
        },
        {
            number: '6',
            title: 'Track History',
            description: 'All generated papers are saved in your history for future reference, reuse, or analysis.',
            icon: '📊'
        }
    ];

    const features = [
        {
            title: 'Smart Algorithm',
            description: 'Our Fisher-Yates shuffle algorithm ensures truly random selection without any bias or pattern.'
        },
        {
            title: 'Difficulty Distribution',
            description: 'Automatically balances questions across Easy, Medium, and Hard levels according to your specifications.'
        },
        {
            title: 'No Duplicates',
            description: 'Intelligent tracking prevents the same question from appearing twice in a paper.'
        },
        {
            title: 'Time Management',
            description: 'Set questions with specific time allocations to ensure proper paper distribution.'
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
                            How It Works
                        </h1>
                        <p className="page-subtitle" style={{ fontSize: '24px', maxWidth: '800px', margin: '0 auto' }}>
                            Simple Steps to Generate Perfect Question Papers
                        </p>
                    </div>
                </section>

                {/* Step-by-Step Process */}
                <section style={{ marginBottom: '80px' }}>
                    <div className="section-header" style={{ textAlign: 'center', marginBottom: '60px' }}>
                        <h2 style={{ fontSize: '36px', marginBottom: '10px' }}>The Process</h2>
                        <p style={{ color: 'var(--text-secondary)', fontSize: '18px' }}>6 Simple Steps</p>
                    </div>

                    <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '30px', maxWidth: '900px', margin: '0 auto' }}>
                        {steps.map((step, index) => (
                            <div key={index} style={{ display: 'grid', gridTemplateColumns: '80px 1fr', gap: '30px', alignItems: 'start' }}>
                                {/* Step Number */}
                                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                                    <div style={{
                                        width: '80px',
                                        height: '80px',
                                        borderRadius: '50%',
                                        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                        flexDirection: 'column',
                                        color: 'white',
                                        fontWeight: 'bold',
                                        fontSize: '24px'
                                    }}>
                                        <div style={{ fontSize: '32px', marginBottom: '5px' }}>{step.icon}</div>
                                        <div style={{ fontSize: '18px' }}>Step {step.number}</div>
                                    </div>
                                    {index < steps.length - 1 && (
                                        <div style={{ width: '3px', height: '80px', background: 'var(--primary-color)', margin: '10px 0' }}></div>
                                    )}
                                </div>

                                {/* Step Content */}
                                <div className="glass-card" style={{ padding: '25px' }}>
                                    <h3 style={{ fontSize: '22px', marginBottom: '10px', color: 'var(--text-primary)' }}>
                                        {step.title}
                                    </h3>
                                    <p style={{ color: 'var(--text-secondary)', lineHeight: '1.8' }}>
                                        {step.description}
                                    </p>
                                </div>
                            </div>
                        ))}
                    </div>
                </section>

                {/* Key Features Section */}
                <section style={{ marginBottom: '80px' }}>
                    <div className="section-header" style={{ textAlign: 'center', marginBottom: '50px' }}>
                        <h2 style={{ fontSize: '36px', marginBottom: '10px' }}>Key Features in Action</h2>
                        <p style={{ color: 'var(--text-secondary)', fontSize: '18px' }}>How our system works behind the scenes</p>
                    </div>

                    <div className="dashboard-grid">
                        {features.map((feature, index) => (
                            <div key={index} className="glass-card" style={{ padding: '30px' }}>
                                <div style={{ fontSize: '40px', marginBottom: '15px' }}>
                                    {index === 0 && '🧠'}
                                    {index === 1 && '📊'}
                                    {index === 2 && '🔒'}
                                    {index === 3 && '⏱️'}
                                </div>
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

                {/* Workflow Visualization */}
                <section style={{ marginBottom: '80px' }}>
                    <div className="glass-card" style={{ 
                        padding: '60px 40px',
                        background: 'linear-gradient(135deg, rgba(102, 126, 234, 0.05), rgba(118, 75, 162, 0.05))',
                        border: '1px solid rgba(102, 126, 234, 0.2)'
                    }}>
                        <h2 style={{ fontSize: '32px', marginBottom: '50px', textAlign: 'center', color: 'var(--text-primary)' }}>
                            Complete Workflow
                        </h2>
                        <div style={{ position: 'relative' }}>
                            {/* Connecting Line */}
                            <div style={{
                                position: 'absolute',
                                top: '30px',
                                left: '5%',
                                right: '5%',
                                height: '3px',
                                background: 'linear-gradient(to right, var(--primary-color), var(--primary-color))',
                                zIndex: 0
                            }}></div>
                            
                            {/* Workflow Items */}
                            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))', gap: '30px', position: 'relative', zIndex: 1 }}>
                                {['Question\nBank', 'Configure\nSettings', 'Generate\nPaper', 'Review\nPaper', 'Export\nPDF', 'Save\nHistory'].map((stage, index) => (
                                    <div key={index} style={{ textAlign: 'center', padding: '20px' }}>
                                        <div style={{
                                            background: 'linear-gradient(135deg, var(--primary-color), #764ba2)',
                                            color: 'white',
                                            width: '70px',
                                            height: '70px',
                                            borderRadius: '50%',
                                            display: 'flex',
                                            alignItems: 'center',
                                            justifyContent: 'center',
                                            margin: '0 auto 20px',
                                            fontWeight: 'bold',
                                            fontSize: '20px',
                                            boxShadow: '0 8px 20px rgba(102, 126, 234, 0.3)',
                                            border: '2px solid rgba(255, 255, 255, 0.2)'
                                        }}>
                                            {index + 1}
                                        </div>
                                        <p style={{ 
                                            color: 'var(--text-primary)', 
                                            fontSize: '15px', 
                                            whiteSpace: 'pre-line',
                                            fontWeight: '600',
                                            lineHeight: '1.5'
                                        }}>
                                            {stage}
                                        </p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </section>

                {/* Quick Tips */}
                <section style={{ marginBottom: '80px' }}>
                    <div className="glass-card" style={{ padding: '40px', background: 'linear-gradient(135deg, rgba(102, 126, 234, 0.1), rgba(118, 75, 162, 0.1))' }}>
                        <h3 style={{ fontSize: '24px', marginBottom: '30px', color: 'var(--text-primary)' }}>💡 Quick Tips</h3>
                        <ul style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px', listStyle: 'none', padding: 0 }}>
                            <li style={{ display: 'flex', gap: '15px', alignItems: 'flex-start' }}>
                                <span style={{ color: 'var(--primary-color)', fontWeight: 'bold' }}>✓</span>
                                <span style={{ color: 'var(--text-secondary)' }}>Ensure your question bank is well-organized before generating</span>
                            </li>
                            <li style={{ display: 'flex', gap: '15px', alignItems: 'flex-start' }}>
                                <span style={{ color: 'var(--primary-color)', fontWeight: 'bold' }}>✓</span>
                                <span style={{ color: 'var(--text-secondary)' }}>Always review the generated paper before final export</span>
                            </li>
                            <li style={{ display: 'flex', gap: '15px', alignItems: 'flex-start' }}>
                                <span style={{ color: 'var(--primary-color)', fontWeight: 'bold' }}>✓</span>
                                <span style={{ color: 'var(--text-secondary)' }}>Use custom marks and scoring rules for better papers</span>
                            </li>
                            <li style={{ display: 'flex', gap: '15px', alignItems: 'flex-start' }}>
                                <span style={{ color: 'var(--primary-color)', fontWeight: 'bold' }}>✓</span>
                                <span style={{ color: 'var(--text-secondary)' }}>Keep copies of generated papers in history for reference</span>
                            </li>
                        </ul>
                    </div>
                </section>
            </div>

            <Footer />
        </div>
    );
};

export default HowItWorks;
