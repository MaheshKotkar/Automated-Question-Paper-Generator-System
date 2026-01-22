import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useState, useEffect } from 'react';

const Navbar = () => {
    const { user, logout } = useAuth();
    const navigate = useNavigate();
    const location = useLocation();
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    const handleLogout = () => {
        logout();
        navigate('/login');
        setIsMenuOpen(false);
    };

    const isActive = (path) => location.pathname === path ? 'active' : '';

    // Close menu when route changes
    useEffect(() => {
        setIsMenuOpen(false);
    }, [location]);

    // Close menu when clicking outside
    useEffect(() => {
        const handleClickOutside = (e) => {
            if (isMenuOpen && !e.target.closest('.navbar-mobile-menu') && !e.target.closest('.hamburger-btn')) {
                setIsMenuOpen(false);
            }
        };

        document.addEventListener('click', handleClickOutside);
        return () => document.removeEventListener('click', handleClickOutside);
    }, [isMenuOpen]);

    return (
        <nav className="navbar">
            <div className="navbar-brand">
                <Link to="/dashboard">✨ QP Generator</Link>
            </div>

            {/* Desktop Navigation */}
            <div className="navbar-links">
                <Link to="/dashboard" className={`nav-link ${isActive('/dashboard')}`}>Dashboard</Link>
                <Link to="/subjects" className={`nav-link ${isActive('/subjects')}`}>Subjects</Link>
                <Link to="/questions" className={`nav-link ${isActive('/questions')}`}>Questions</Link>
                <Link to="/generate" className={`nav-link ${isActive('/generate')}`}>Generate</Link>
                <Link to="/history" className={`nav-link ${isActive('/history')}`}>History</Link>
            </div>

            {/* User Section */}
            <div className="navbar-user">
                <div className="user-profile">
                    <div className="user-avatar">
                        {user?.name?.charAt(0).toUpperCase() || 'U'}
                    </div>
                    <span className="user-name">{user?.name}</span>
                </div>
                <div className="h-divider"></div>
                <button onClick={handleLogout} className="btn-logout" title="Logout">
                    <span>Logout</span>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"></path>
                        <polyline points="16 17 21 12 16 7"></polyline>
                        <line x1="21" y1="12" x2="9" y2="12"></line>
                    </svg>
                </button>
            </div>

            {/* Mobile Hamburger Button */}
            <button 
                className="hamburger-btn" 
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                title="Toggle menu"
            >
                <span className={`hamburger-line ${isMenuOpen ? 'open' : ''}`}></span>
                <span className={`hamburger-line ${isMenuOpen ? 'open' : ''}`}></span>
                <span className={`hamburger-line ${isMenuOpen ? 'open' : ''}`}></span>
            </button>

            {/* Mobile Navigation Menu */}
            {isMenuOpen && (
                <div className="navbar-mobile-menu">
                    <Link to="/dashboard" className={`mobile-nav-link ${isActive('/dashboard')}`}>Dashboard</Link>
                    <Link to="/subjects" className={`mobile-nav-link ${isActive('/subjects')}`}>Subjects</Link>
                    <Link to="/questions" className={`mobile-nav-link ${isActive('/questions')}`}>Questions</Link>
                    <Link to="/generate" className={`mobile-nav-link ${isActive('/generate')}`}>Generate</Link>
                    <Link to="/history" className={`mobile-nav-link ${isActive('/history')}`}>History</Link>
                </div>
            )}
        </nav>
    );
};

export default Navbar;
