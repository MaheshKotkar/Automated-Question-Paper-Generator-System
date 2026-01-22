import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

const Dashboard = () => {
    const modules = [
        {
            title: 'Subjects',
            description: 'Manage subjects and course information',
            icon: '📚',
            link: '/subjects',
            color: '#3B82F6'
        },
        {
            title: 'Chapters',
            description: 'Organize chapters within subjects',
            icon: '📖',
            link: '/chapters',
            color: '#8B5CF6'
        },
        {
            title: 'Question Bank',
            description: 'Add and manage exam questions',
            icon: '❓',
            link: '/questions',
            color: '#10B981'
        },
        {
            title: 'Generate Paper',
            description: 'Create new question paper with pattern',
            icon: '🎯',
            link: '/generate',
            color: '#F59E0B'
        },
        {
            title: 'Paper History',
            description: 'View and download generated papers',
            icon: '📄',
            link: '/history',
            color: '#EF4444'
        }
    ];

    return (
        <div className="app-container">
            <Navbar />

            <div className="page-content animate-fade-in">
                <div className="page-header" style={{ textAlign: 'center', marginBottom: '60px' }}>
                    <h1 className="page-title text-gradient" style={{ fontSize: '48px', justifyContent: 'center' }}>Dashboard</h1>
                    <p className="page-subtitle" style={{ margin: '0 auto' }}>Manage your question papers and subjects efficiently</p>
                </div>

                <div className="dashboard-grid">
                    {modules.map((module, index) => (
                        <Link
                            to={module.link}
                            key={index}
                            className="module-card glass-card"
                            style={{
                                animationDelay: `${index * 100}ms`,
                                '--hover-color': module.color
                            }}
                        >
                            <div className="module-icon-wrapper" style={{ color: module.color, background: `${module.color}15` }}>
                                {module.icon}
                            </div>
                            <h3 className="module-title">{module.title}</h3>
                            <p className="module-desc">{module.description}</p>
                        </Link>
                    ))}
                </div>
            </div>
            <Footer />
        </div>
    );
};

export default Dashboard;
