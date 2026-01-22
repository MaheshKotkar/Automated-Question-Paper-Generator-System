import { Link } from 'react-router-dom';

const Footer = () => {
    const currentYear = new Date().getFullYear();

    return (
        <footer className="footer" style={{ 
            background: '#1a1a2e',
            color: '#fff',
            padding: '60px 20px 0'
        }}>
            <div className="footer-content" style={{ 
                display: 'grid', 
                gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', 
                gap: '50px',
                maxWidth: '1200px',
                margin: '0 auto',
                paddingBottom: '40px'
            }}>
                {/* Brand Section */}
                <div className="footer-col">
                    <Link to="/" className="footer-logo" style={{
                        fontSize: '28px',
                        fontWeight: '800',
                        color: '#fff',
                        textDecoration: 'none',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '10px',
                        marginBottom: '15px',
                        letterSpacing: '-0.5px'
                    }}>
                        <span style={{ fontSize: '32px' }}>📚</span> 
                        QP Generator
                    </Link>
                    <p className="footer-description" style={{ 
                        color: 'rgba(255,255,255,0.85)', 
                        lineHeight: '1.8',
                        fontSize: '14px',
                        marginBottom: '20px'
                    }}>
                        Revolutionizing education with intelligent question paper generation. Create balanced, fair, and professional exam papers instantly.
                    </p>
                    <div style={{ display: 'flex', gap: '12px', marginTop: '20px', flexWrap: 'wrap' }}>
                        <a href="https://www.linkedin.com" target="_blank" rel="noopener noreferrer" title="LinkedIn" style={{ width: '40px', height: '40px', borderRadius: '50%', background: '#0077B5', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontSize: '20px', transition: 'all 0.3s', cursor: 'pointer', textDecoration: 'none' }} onMouseOver={(e) => e.target.style.transform = 'scale(1.1)'} onMouseOut={(e) => e.target.style.transform = 'scale(1)'}>in</a>
                        <a href="https://www.twitter.com" target="_blank" rel="noopener noreferrer" title="Twitter" style={{ width: '40px', height: '40px', borderRadius: '50%', background: '#1DA1F2', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontSize: '18px', transition: 'all 0.3s', cursor: 'pointer', textDecoration: 'none' }} onMouseOver={(e) => e.target.style.transform = 'scale(1.1)'} onMouseOut={(e) => e.target.style.transform = 'scale(1)'}>𝕏</a>
                        <a href="https://www.facebook.com" target="_blank" rel="noopener noreferrer" title="Facebook" style={{ width: '40px', height: '40px', borderRadius: '50%', background: '#1877F2', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontSize: '20px', transition: 'all 0.3s', cursor: 'pointer', textDecoration: 'none' }} onMouseOver={(e) => e.target.style.transform = 'scale(1.1)'} onMouseOut={(e) => e.target.style.transform = 'scale(1)'}>f</a>
                        <a href="https://www.instagram.com" target="_blank" rel="noopener noreferrer" title="Instagram" style={{ width: '40px', height: '40px', borderRadius: '50%', background: 'linear-gradient(45deg, #f09433 0%, #e6683c 25%, #dc2743 50%, #cc2366 75%, #bc1888 100%)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontSize: '18px', transition: 'all 0.3s', cursor: 'pointer', textDecoration: 'none' }} onMouseOver={(e) => e.target.style.transform = 'scale(1.1)'} onMouseOut={(e) => e.target.style.transform = 'scale(1)'}>📷</a>
                        <a href="https://www.youtube.com" target="_blank" rel="noopener noreferrer" title="YouTube" style={{ width: '40px', height: '40px', borderRadius: '50%', background: '#FF0000', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontSize: '18px', transition: 'all 0.3s', cursor: 'pointer', textDecoration: 'none' }} onMouseOver={(e) => e.target.style.transform = 'scale(1.1)'} onMouseOut={(e) => e.target.style.transform = 'scale(1)'}>▶</a>
                    </div>
                </div>

                {/* Quick Links */}
                <div className="footer-col">
                    <h4 style={{ fontSize: '16px', fontWeight: '700', marginBottom: '20px', textTransform: 'uppercase', letterSpacing: '1px' }}>🔗 Quick Links</h4>
                    <div className="footer-links-group" style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                        <Link to="/dashboard" className="footer-link" style={{ color: 'rgba(255,255,255,0.85)', textDecoration: 'none', transition: 'all 0.3s' }} onMouseOver={(e) => e.target.style.color = '#fff'} onMouseOut={(e) => e.target.style.color = 'rgba(255,255,255,0.85)'}>📊 Dashboard</Link>
                        <Link to="/subjects" className="footer-link" style={{ color: 'rgba(255,255,255,0.85)', textDecoration: 'none', transition: 'all 0.3s' }} onMouseOver={(e) => e.target.style.color = '#fff'} onMouseOut={(e) => e.target.style.color = 'rgba(255,255,255,0.85)'}>📖 Subjects</Link>
                        <Link to="/questions" className="footer-link" style={{ color: 'rgba(255,255,255,0.85)', textDecoration: 'none', transition: 'all 0.3s' }} onMouseOver={(e) => e.target.style.color = '#fff'} onMouseOut={(e) => e.target.style.color = 'rgba(255,255,255,0.85)'}>❓ Question Bank</Link>
                        <Link to="/generate" className="footer-link" style={{ color: 'rgba(255,255,255,0.85)', textDecoration: 'none', transition: 'all 0.3s' }} onMouseOver={(e) => e.target.style.color = '#fff'} onMouseOut={(e) => e.target.style.color = 'rgba(255,255,255,0.85)'}>⚙️ Generate Paper</Link>
                        <Link to="/history" className="footer-link" style={{ color: 'rgba(255,255,255,0.85)', textDecoration: 'none', transition: 'all 0.3s' }} onMouseOver={(e) => e.target.style.color = '#fff'} onMouseOut={(e) => e.target.style.color = 'rgba(255,255,255,0.85)'}>📜 History</Link>
                    </div>
                </div>

                {/* Information */}
                <div className="footer-col">
                    <h4 style={{ fontSize: '16px', fontWeight: '700', marginBottom: '20px', textTransform: 'uppercase', letterSpacing: '1px' }}>ℹ️ Information</h4>
                    <div className="footer-links-group" style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                        <Link to="/about" className="footer-link" style={{ color: 'rgba(255,255,255,0.85)', textDecoration: 'none', transition: 'all 0.3s' }} onMouseOver={(e) => e.target.style.color = '#fff'} onMouseOut={(e) => e.target.style.color = 'rgba(255,255,255,0.85)'}>🎯 About Us</Link>
                        <Link to="/contact" className="footer-link" style={{ color: 'rgba(255,255,255,0.85)', textDecoration: 'none', transition: 'all 0.3s' }} onMouseOver={(e) => e.target.style.color = '#fff'} onMouseOut={(e) => e.target.style.color = 'rgba(255,255,255,0.85)'}>💬 Contact Us</Link>
                        <Link to="/features" className="footer-link" style={{ color: 'rgba(255,255,255,0.85)', textDecoration: 'none', transition: 'all 0.3s' }} onMouseOver={(e) => e.target.style.color = '#fff'} onMouseOut={(e) => e.target.style.color = 'rgba(255,255,255,0.85)'}>✨ Features</Link>
                        <Link to="/how-it-works" className="footer-link" style={{ color: 'rgba(255,255,255,0.85)', textDecoration: 'none', transition: 'all 0.3s' }} onMouseOver={(e) => e.target.style.color = '#fff'} onMouseOut={(e) => e.target.style.color = 'rgba(255,255,255,0.85)'}>🚀 How It Works</Link>
                        <Link to="/faq" className="footer-link" style={{ color: 'rgba(255,255,255,0.85)', textDecoration: 'none', transition: 'all 0.3s' }} onMouseOver={(e) => e.target.style.color = '#fff'} onMouseOut={(e) => e.target.style.color = 'rgba(255,255,255,0.85)'}>❓ FAQ</Link>
                    </div>
                </div>

                {/* Contact Info */}
                <div className="footer-col">
                    <h4 style={{ fontSize: '16px', fontWeight: '700', marginBottom: '20px', textTransform: 'uppercase', letterSpacing: '1px' }}>📞 Contact Info</h4>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '12px', background: 'rgba(255,255,255,0.1)', borderRadius: '8px', borderLeft: '3px solid #fff' }}>
                            <span style={{ fontSize: '20px' }}>📧</span>
                            <a href="mailto:support@qpgenerator.com" style={{ color: '#fff', textDecoration: 'none', fontSize: '14px', transition: 'all 0.3s' }} onMouseOver={(e) => e.target.style.textDecoration = 'underline'} onMouseOut={(e) => e.target.style.textDecoration = 'none'}>support@qpgenerator.com</a>
                        </div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '12px', background: 'rgba(255,255,255,0.1)', borderRadius: '8px', borderLeft: '3px solid #fff' }}>
                            <span style={{ fontSize: '20px' }}>📞</span>
                            <a href="tel:+911234567890" style={{ color: '#fff', textDecoration: 'none', fontSize: '14px', transition: 'all 0.3s' }} onMouseOver={(e) => e.target.style.textDecoration = 'underline'} onMouseOut={(e) => e.target.style.textDecoration = 'none'}>+91 123 456 7890</a>
                        </div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '12px', background: 'rgba(255,255,255,0.1)', borderRadius: '8px', borderLeft: '3px solid #fff' }}>
                            <span style={{ fontSize: '20px' }}>📍</span>
                            <span style={{ fontSize: '14px' }}>Educational Tech Hub, India</span>
                        </div>
                    </div>
                </div>
            </div>

            {/* Footer Bottom */}
            <div className="footer-bottom" style={{ 
                borderTop: '1px solid rgba(255,255,255,0.2)', 
                marginTop: '0', 
                paddingTop: '30px',
                paddingBottom: '30px',
                textAlign: 'center',
                background: 'rgba(0,0,0,0.2)'
            }}>
                <p style={{ margin: '0 0 10px 0', fontSize: '14px', color: 'rgba(255,255,255,0.9)' }}>
                    © {currentYear} <strong>Question Paper Generator</strong>. All rights reserved.
                </p>
                <p style={{ margin: '0', fontSize: '12px', color: 'rgba(255,255,255,0.7)' }}>
                    Built with 💜 for educators | Made to empower education
                </p>
            </div>
        </footer>
    );
};

export default Footer;
