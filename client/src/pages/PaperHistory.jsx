import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import api from '../services/api';

const PaperHistory = () => {
    const [papers, setPapers] = useState([]);
    const [loading, setLoading] = useState(true);
    const navigate = useNavigate();

    useEffect(() => {
        fetchPapers();
    }, []);

    const fetchPapers = async () => {
        try {
            const response = await api.get('/question-papers');
            setPapers(response.data.data);
        } catch (error) {
            console.error('Error fetching papers:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleView = (paperId) => {
        navigate(`/preview/${paperId}`);
    };

    const handleDelete = async (id) => {
        if (!window.confirm('Are you sure you want to delete this question paper?')) return;

        try {
            await api.delete(`/question-papers/${id}`);
            fetchPapers();
        } catch (error) {
            alert(error.response?.data?.message || 'Delete failed');
        }
    };

    if (loading) {
        return (
            <div className="app-container">
                <Navbar />
                <div className="loading-container">
                    <div className="loading-spinner"></div>
                </div>
            </div>
        );
    }

    return (
        <div className="app-container">
            <Navbar />

            <div className="page-content">
                <div className="page-header">
                    <h1>📄 Generated Papers History</h1>
                    <button onClick={() => navigate('/generate')} className="btn btn-primary">
                        + Generate New Paper
                    </button>
                </div>

                <div className="dashboard-grid">
                    {papers.length === 0 ? (
                        <div className="glass-card" style={{ gridColumn: '1 / -1', textAlign: 'center', padding: '60px' }}>
                            <h3 style={{ fontSize: '24px', marginBottom: '10px' }}>No question papers generated yet</h3>
                            <p style={{ color: 'var(--text-secondary)', marginBottom: '20px' }}>Create your first question paper to see it here</p>
                            <button onClick={() => navigate('/generate')} className="btn btn-primary">
                                Generate Paper Now
                            </button>
                        </div>
                    ) : (
                        papers.map(paper => (
                            <div key={paper._id} className="glass-card" style={{ display: 'flex', flexDirection: 'column' }}>
                                <div className="paper-card-header" style={{ marginBottom: '15px', paddingBottom: '15px', borderBottom: '1px solid var(--border-glass)' }}>
                                    <h3 style={{ fontSize: '18px', marginBottom: '5px', color: 'var(--primary-color)' }}>{paper.title}</h3>
                                    <span className="badge badge-primary">{paper.subject?.name}</span>
                                </div>

                                <div className="paper-card-body" style={{ flex: 1 }}>
                                    <div className="paper-stat" style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px', fontSize: '14px' }}>
                                        <span className="stat-label" style={{ color: 'var(--text-secondary)' }}>Total Marks:</span>
                                        <span className="stat-value" style={{ fontWeight: 600 }}>{paper.totalMarks}</span>
                                    </div>

                                    <div className="paper-stat" style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px', fontSize: '14px' }}>
                                        <span className="stat-label" style={{ color: 'var(--text-secondary)' }}>Sections:</span>
                                        <span className="stat-value" style={{ fontWeight: 600 }}>{paper.pattern?.sections?.length || 0}</span>
                                    </div>

                                    <div className="paper-stat" style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px', fontSize: '14px' }}>
                                        <span className="stat-label" style={{ color: 'var(--text-secondary)' }}>Generated:</span>
                                        <span className="stat-value" style={{ fontWeight: 600 }}>
                                            {new Date(paper.generatedAt).toLocaleDateString()}
                                        </span>
                                    </div>
                                </div>

                                <div className="paper-card-actions" style={{ display: 'flex', gap: '10px', marginTop: '20px' }}>
                                    <button
                                        onClick={() => handleView(paper._id)}
                                        className="btn btn-primary btn-sm"
                                        style={{ flex: 1 }}
                                    >
                                        View
                                    </button>
                                    <button
                                        onClick={() => handleDelete(paper._id)}
                                        className="btn btn-danger btn-sm"
                                    >
                                        Delete
                                    </button>
                                </div>
                            </div>
                        ))
                    )}
                </div>
            </div>
            <Footer />
        </div>
    );
};

export default PaperHistory;
