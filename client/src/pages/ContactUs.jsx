import { useState } from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import api from '../services/api';

const ContactUs = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        subject: '',
        message: ''
    });
    const [status, setStatus] = useState({ type: '', message: '' });
    const [loading, setLoading] = useState(false);

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
        setStatus({ type: '', message: '' });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setStatus({ type: '', message: '' });

        // Simulate form submission (you can connect to a real API later)
        try {
            // Simulate API call
            await new Promise(resolve => setTimeout(resolve, 1500));

            // In production, you would send this to your backend:
            // await api.post('/contact', formData);

            setStatus({
                type: 'success',
                message: 'Thank you for contacting us! We will get back to you within 24 hours.'
            });
            setFormData({ name: '', email: '', subject: '', message: '' });
        } catch (error) {
            setStatus({
                type: 'error',
                message: 'Failed to send message. Please try again or email us directly.'
            });
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="app-container">
            <Navbar />

            <div className="page-content animate-slide-up">
                {/* Hero Section */}
                <section style={{ textAlign: 'center', margin: '40px 0 60px' }}>
                    <h1 className="page-title text-gradient" style={{ fontSize: '48px', marginBottom: '15px' }}>Get In Touch</h1>
                    <p className="page-subtitle" style={{ fontSize: '20px', maxWidth: '600px', margin: '0 auto' }}>
                        Have questions? We'd love to hear from you.
                    </p>
                </section>

                <div style={{ display: 'grid', gridTemplateColumns: '1.5fr 1fr', gap: '40px', maxWidth: '1200px', margin: '0 auto' }}>

                    {/* Contact Form */}
                    <div className="glass-card">
                        <div className="form-header" style={{ marginBottom: '30px' }}>
                            <h2 style={{ fontSize: '24px', marginBottom: '10px' }}>Send Us a Message</h2>
                            <p style={{ color: 'var(--text-secondary)' }}>Fill out the form below and our team will get back to you shortly.</p>
                        </div>

                        {status.message && (
                            <div className={`status-message ${status.type}`} style={{ padding: '15px', borderRadius: '8px', marginBottom: '20px', background: status.type === 'success' ? '#d1fae5' : '#fee2e2', color: status.type === 'success' ? '#065f46' : '#991b1b' }}>
                                {status.type === 'success' ? '✅ ' : '❌ '}
                                {status.message}
                            </div>
                        )}

                        <form onSubmit={handleSubmit} className="contact-form">
                            <div className="form-row" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
                                <div className="form-group">
                                    <label htmlFor="name" className="form-label">Your Name *</label>
                                    <input
                                        type="text"
                                        id="name"
                                        name="name"
                                        className="input-field"
                                        value={formData.name}
                                        onChange={handleChange}
                                        placeholder="John Doe"
                                        required
                                    />
                                </div>

                                <div className="form-group">
                                    <label htmlFor="email" className="form-label">Email Address *</label>
                                    <input
                                        type="email"
                                        id="email"
                                        name="email"
                                        className="input-field"
                                        value={formData.email}
                                        onChange={handleChange}
                                        placeholder="john@example.com"
                                        required
                                    />
                                </div>
                            </div>

                            <div className="form-group">
                                <label htmlFor="subject" className="form-label">Subject *</label>
                                <input
                                    type="text"
                                    id="subject"
                                    name="subject"
                                    className="input-field"
                                    value={formData.subject}
                                    onChange={handleChange}
                                    placeholder="How can we help you?"
                                    required
                                />
                            </div>

                            <div className="form-group">
                                <label htmlFor="message" className="form-label">Message *</label>
                                <textarea
                                    id="message"
                                    name="message"
                                    className="textarea-field"
                                    value={formData.message}
                                    onChange={handleChange}
                                    placeholder="Tell us more about your query..."
                                    rows="6"
                                    required
                                />
                            </div>

                            <button type="submit" className="btn btn-primary btn-lg" style={{ width: '100%' }} disabled={loading}>
                                {loading ? 'Sending...' : '📧 Send Message'}
                            </button>
                        </form>
                    </div>

                    {/* Contact Info Cards */}
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                        <div className="glass-card" style={{ padding: '30px' }}>
                            <div style={{ fontSize: '32px', marginBottom: '15px' }}>📧</div>
                            <h3 style={{ fontSize: '18px', marginBottom: '5px' }}>Email Us</h3>
                            <p style={{ color: 'var(--text-secondary)', marginBottom: '10px' }}>Our support team is available 24/7</p>
                            <a href="mailto:support@qpgenerator.com" style={{ color: 'var(--primary-color)', fontWeight: '600', textDecoration: 'none' }}>support@qpgenerator.com</a>
                        </div>

                        <div className="glass-card" style={{ padding: '30px' }}>
                            <div style={{ fontSize: '32px', marginBottom: '15px' }}>📞</div>
                            <h3 style={{ fontSize: '18px', marginBottom: '5px' }}>Call Us</h3>
                            <p style={{ color: 'var(--text-secondary)', marginBottom: '10px' }}>Mon - Fri: 9AM to 6PM IST</p>
                            <a href="tel:+911234567890" style={{ color: 'var(--primary-color)', fontWeight: '600', textDecoration: 'none' }}>+91 123 456 7890</a>
                        </div>

                        <div className="glass-card" style={{ padding: '30px' }}>
                            <div style={{ fontSize: '32px', marginBottom: '15px' }}>📍</div>
                            <h3 style={{ fontSize: '18px', marginBottom: '5px' }}>Visit Us</h3>
                            <p style={{ color: 'var(--text-secondary)', marginBottom: '10px' }}>Educational Tech Hub</p>
                            <address style={{ fontStyle: 'normal', color: 'var(--text-primary)' }}>Mumbai, Maharashtra, India</address>
                        </div>
                    </div>
                </div>
            </div>
            <Footer />
        </div>
    );
};

export default ContactUs;
