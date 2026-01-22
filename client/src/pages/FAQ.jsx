import { useState } from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

const FAQ = () => {
    const [expandedIndex, setExpandedIndex] = useState(null);

    const faqs = [
        {
            category: 'General',
            questions: [
                {
                    q: 'What is Question Paper Generator?',
                    a: 'Question Paper Generator is an intelligent automated system that creates fair and balanced exam papers using advanced algorithms. It saves educators time while ensuring academic integrity by randomly selecting questions from your question bank based on your specified criteria.'
                },
                {
                    q: 'Who can use Question Paper Generator?',
                    a: 'Any educator, institution, or educational body can use our platform. It\'s designed for teachers, professors, schools, colleges, and universities that need to create exam papers regularly.'
                },
                {
                    q: 'What are the system requirements?',
                    a: 'You only need a web browser and an internet connection. Our platform is cloud-based and works on Windows, Mac, Linux, and mobile devices.'
                },
                {
                    q: 'Is there a free trial available?',
                    a: 'Yes! We offer a free trial with limited features. You can sign up on our platform to start using the basic features immediately.'
                }
            ]
        },
        {
            category: 'Features & Functionality',
            questions: [
                {
                    q: 'How does the random selection algorithm work?',
                    a: 'We use the Fisher-Yates shuffle algorithm, which is a proven mathematically sound method for generating truly random sequences without bias. This ensures fair and unbiased question selection every time.'
                },
                {
                    q: 'Can I customize difficulty levels?',
                    a: 'Absolutely! You can set custom percentages for Easy, Medium, and Hard questions. The system will automatically balance the paper according to your specifications.'
                },
                {
                    q: 'How does duplicate prevention work?',
                    a: 'Our intelligent tracking system maintains a record of all selected questions and prevents the same question from appearing twice in the same paper, ensuring unique and varied papers.'
                },
                {
                    q: 'Can I generate multiple papers from one question bank?',
                    a: 'Yes! You can generate unlimited unique papers from the same question bank. Each generation creates a different combination based on your settings.'
                },
                {
                    q: 'What formats can I export papers in?',
                    a: 'Currently, we support PDF export with professional formatting. The PDFs include question numbers, marks, and proper page breaks for ready-to-print papers.'
                }
            ]
        },
        {
            category: 'Question Bank Management',
            questions: [
                {
                    q: 'How do I organize my questions?',
                    a: 'You can organize questions by Subject > Chapter > Question. Each question can be tagged with difficulty levels, marks, and custom tags for easy categorization.'
                },
                {
                    q: 'Can I import questions from other sources?',
                    a: 'Currently, you can add questions manually through our interface. We\'re working on batch import features for future updates.'
                },
                {
                    q: 'Is there a limit on the number of questions I can add?',
                    a: 'No! Our cloud-based system can handle unlimited questions. You can build as large a question bank as you need.'
                },
                {
                    q: 'Can I edit questions after adding them?',
                    a: 'Yes, you can edit any question anytime. Changes are instantly reflected in the system, though previously generated papers won\'t be affected.'
                }
            ]
        },
        {
            category: 'Generating Papers',
            questions: [
                {
                    q: 'How long does it take to generate a paper?',
                    a: 'Most papers are generated in seconds. Even complex papers with hundreds of questions and custom rules typically take less than 30 seconds.'
                },
                {
                    q: 'Can I set the total marks for a paper?',
                    a: 'Yes! You can set total marks, and the system will automatically select questions that add up to your desired total.'
                },
                {
                    q: 'Can I regenerate the same paper?',
                    a: 'You can generate new papers with the same settings, but each generation will create a different combination of questions due to the random selection process.'
                },
                {
                    q: 'What if I don\'t like the generated paper?',
                    a: 'Simply generate again! You can keep generating papers until you get one that meets your requirements. Each generation is completely new.'
                }
            ]
        },
        {
            category: 'Security & Data',
            questions: [
                {
                    q: 'Is my data secure?',
                    a: 'Yes! We use enterprise-grade encryption and security measures. All your question banks and generated papers are securely stored in our cloud infrastructure.'
                },
                {
                    q: 'Can others access my questions?',
                    a: 'No. Your question bank is completely private and accessible only to you and users you explicitly grant access to through our sharing features.'
                },
                {
                    q: 'Can I back up my questions?',
                    a: 'Yes! Your data is automatically backed up on our secure servers. You can also manually export your question bank for additional security.'
                },
                {
                    q: 'What happens to my data if I delete my account?',
                    a: 'If you delete your account, all your data will be permanently removed after a 30-day grace period. You can request a data export before deletion.'
                }
            ]
        },
        {
            category: 'Technical Issues',
            questions: [
                {
                    q: 'The page won\'t load. What should I do?',
                    a: 'First, try refreshing the page. If the issue persists, clear your browser cache and cookies. If you still have issues, please contact our support team at support@qpgenerator.com.'
                },
                {
                    q: 'I\'m having trouble logging in.',
                    a: 'Ensure you\'re using the correct username/email and password. If you forgot your password, use the "Forgot Password" option on the login page. For further help, contact support.'
                },
                {
                    q: 'The PDF export isn\'t working.',
                    a: 'Make sure you\'re using a modern web browser (Chrome, Firefox, Safari, Edge). If the issue continues, try a different browser or contact our support team.'
                },
                {
                    q: 'How do I report a bug?',
                    a: 'Please use the feedback form on our contact page or email us at support@qpgenerator.com with detailed information about the issue.'
                }
            ]
        },
        {
            category: 'Billing & Subscription',
            questions: [
                {
                    q: 'What are the pricing plans?',
                    a: 'We offer Free, Pro, and Enterprise plans. Visit our pricing page for detailed information about features and costs for each tier.'
                },
                {
                    q: 'Can I upgrade or downgrade my plan anytime?',
                    a: 'Yes! You can change your plan at any time from your account settings. Changes take effect immediately.'
                },
                {
                    q: 'Is there an annual discount?',
                    a: 'Yes! We offer significant discounts for annual subscriptions. You can choose monthly or annual billing during checkout.'
                },
                {
                    q: 'Do you offer discounts for institutions?',
                    a: 'Yes! We have special pricing for educational institutions. Please contact our sales team at sales@qpgenerator.com for a custom quote.'
                }
            ]
        }
    ];

    const toggleExpand = (index) => {
        setExpandedIndex(expandedIndex === index ? null : index);
    };

    return (
        <div className="app-container">
            <Navbar />

            <div className="page-content animate-slide-up">
                {/* Hero Section */}
                <section style={{ textAlign: 'center', margin: '40px 0 80px' }}>
                    <div className="hero-content">
                        <h1 className="page-title text-gradient" style={{ fontSize: '56px', marginBottom: '20px' }}>
                            Frequently Asked Questions
                        </h1>
                        <p className="page-subtitle" style={{ fontSize: '24px', maxWidth: '800px', margin: '0 auto' }}>
                            Find answers to common questions about Question Paper Generator
                        </p>
                    </div>
                </section>

                {/* FAQ Categories */}
                <section style={{ marginBottom: '80px', maxWidth: '900px', margin: '0 auto' }}>
                    {faqs.map((category, categoryIndex) => (
                        <div key={categoryIndex} style={{ marginBottom: '60px' }}>
                            <h2 style={{
                                fontSize: '28px',
                                marginBottom: '30px',
                                color: 'var(--text-primary)',
                                paddingBottom: '15px',
                                borderBottom: '2px solid var(--primary-color)'
                            }}>
                                {category.category}
                            </h2>

                            <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '15px' }}>
                                {category.questions.map((faq, questionIndex) => {
                                    const globalIndex = faqs.slice(0, categoryIndex).reduce((sum, c) => sum + c.questions.length, 0) + questionIndex;
                                    const isExpanded = expandedIndex === globalIndex;

                                    return (
                                        <div key={questionIndex} className="glass-card" style={{ overflow: 'hidden' }}>
                                            <button
                                                onClick={() => toggleExpand(globalIndex)}
                                                style={{
                                                    width: '100%',
                                                    border: 'none',
                                                    background: 'transparent',
                                                    padding: '20px',
                                                    textAlign: 'left',
                                                    cursor: 'pointer',
                                                    display: 'flex',
                                                    justifyContent: 'space-between',
                                                    alignItems: 'center',
                                                    transition: 'all 0.3s ease'
                                                }}
                                            >
                                                <h3 style={{
                                                    fontSize: '18px',
                                                    color: 'var(--text-primary)',
                                                    margin: 0,
                                                    fontWeight: '600',
                                                    flex: 1
                                                }}>
                                                    {faq.q}
                                                </h3>
                                                <span style={{
                                                    fontSize: '24px',
                                                    color: 'var(--primary-color)',
                                                    marginLeft: '15px',
                                                    transform: isExpanded ? 'rotate(180deg)' : 'rotate(0deg)',
                                                    transition: 'transform 0.3s ease'
                                                }}>
                                                    ▼
                                                </span>
                                            </button>

                                            {isExpanded && (
                                                <div style={{
                                                    padding: '0 20px 20px 20px',
                                                    borderTop: '1px solid rgba(255,255,255,0.1)',
                                                    animation: 'slideDown 0.3s ease'
                                                }}>
                                                    <p style={{
                                                        color: 'var(--text-secondary)',
                                                        lineHeight: '1.8',
                                                        margin: 0
                                                    }}>
                                                        {faq.a}
                                                    </p>
                                                </div>
                                            )}
                                        </div>
                                    );
                                })}
                            </div>
                        </div>
                    ))}
                </section>

                {/* Contact Section */}
                <section style={{ marginBottom: '80px' }}>
                    <div className="glass-card" style={{
                        padding: '50px',
                        textAlign: 'center',
                        background: 'linear-gradient(135deg, rgba(102, 126, 234, 0.1), rgba(118, 75, 162, 0.1))'
                    }}>
                        <h2 style={{ fontSize: '32px', marginBottom: '15px', color: 'var(--text-primary)' }}>
                            Still Have Questions?
                        </h2>
                        <p style={{ fontSize: '18px', color: 'var(--text-secondary)', marginBottom: '30px', maxWidth: '600px', margin: '0 auto 30px' }}>
                            Can't find what you're looking for? Our support team is here to help!
                        </p>
                        <div style={{ display: 'flex', gap: '20px', justifyContent: 'center', flexWrap: 'wrap' }}>
                            <a href="mailto:support@qpgenerator.com" style={{
                                display: 'inline-block',
                                padding: '12px 30px',
                                background: 'var(--primary-color)',
                                color: 'white',
                                borderRadius: '8px',
                                textDecoration: 'none',
                                fontWeight: '600',
                                transition: 'transform 0.3s ease'
                            }} onMouseOver={e => e.target.style.transform = 'translateY(-2px)'} onMouseOut={e => e.target.style.transform = 'translateY(0)'}>
                                📧 Email Support
                            </a>
                            <a href="tel:+911234567890" style={{
                                display: 'inline-block',
                                padding: '12px 30px',
                                background: 'var(--primary-color)',
                                color: 'white',
                                borderRadius: '8px',
                                textDecoration: 'none',
                                fontWeight: '600',
                                transition: 'transform 0.3s ease'
                            }} onMouseOver={e => e.target.style.transform = 'translateY(-2px)'} onMouseOut={e => e.target.style.transform = 'translateY(0)'}>
                                📞 Call Us
                            </a>
                        </div>
                    </div>
                </section>
            </div>

            <Footer />
        </div>
    );
};

export default FAQ;
