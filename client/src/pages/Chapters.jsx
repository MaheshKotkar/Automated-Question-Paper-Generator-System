import { useState, useEffect } from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import api from '../services/api';

const Chapters = () => {
    const [chapters, setChapters] = useState([]);
    const [subjects, setSubjects] = useState([]);
    const [showForm, setShowForm] = useState(false);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const [editingId, setEditingId] = useState(null);
    const [filterSubject, setFilterSubject] = useState('');
    const [formData, setFormData] = useState({
        name: '',
        chapterNumber: '',
        subject: '',
        description: ''
    });

    useEffect(() => {
        fetchSubjects();
        fetchChapters();
    }, []);

    useEffect(() => {
        if (filterSubject) {
            fetchChapters(filterSubject);
        } else {
            fetchChapters();
        }
    }, [filterSubject]);

    const fetchSubjects = async () => {
        try {
            const response = await api.get('/subjects');
            setSubjects(response.data.data);
        } catch (error) {
            console.error('Error fetching subjects:', error);
        }
    };

    const fetchChapters = async (subjectId = '') => {
        try {
            const url = subjectId ? `/chapters?subject=${subjectId}` : '/chapters';
            const response = await api.get(url);
            setChapters(response.data.data);
        } catch (error) {
            console.error('Error fetching chapters:', error);
        }
    };

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');

        try {
            const payload = {
                ...formData,
                chapterNumber: formData.chapterNumber ? Number(formData.chapterNumber) : undefined
            };

            if (editingId) {
                await api.put(`/chapters/${editingId}`, payload);
            } else {
                await api.post('/chapters', payload);
            }

            setFormData({ name: '', chapterNumber: '', subject: '', description: '' });
            setShowForm(false);
            setEditingId(null);
            fetchChapters(filterSubject);
        } catch (error) {
            setError(error.response?.data?.message || 'Operation failed');
        } finally {
            setLoading(false);
        }
    };

    const handleEdit = (chapter) => {
        setFormData({
            name: chapter.name,
            chapterNumber: chapter.chapterNumber || '',
            subject: chapter.subject._id,
            description: chapter.description || ''
        });
        setEditingId(chapter._id);
        setShowForm(true);
    };

    const handleDelete = async (id) => {
        if (!window.confirm('Are you sure you want to delete this chapter?')) return;

        try {
            await api.delete(`/chapters/${id}`);
            fetchChapters(filterSubject);
        } catch (error) {
            alert(error.response?.data?.message || 'Delete failed');
        }
    };

    const handleCancel = () => {
        setFormData({ name: '', chapterNumber: '', subject: '', description: '' });
        setEditingId(null);
        setShowForm(false);
        setError('');
    };

    return (
        <div className="app-container">
            <Navbar />

            <div className="page-content animate-fade-in">
                <div className="page-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div>
                        <h1 className="page-title text-gradient">Chapters</h1>
                        <p className="page-subtitle">Organize curriculum and topics</p>
                    </div>
                    <button
                        onClick={() => setShowForm(!showForm)}
                        className="btn btn-primary"
                    >
                        {showForm ? 'Cancel' : '+ Add Chapter'}
                    </button>
                </div>

                <div className="glass-card" style={{ marginBottom: '30px', padding: '20px' }}>
                    <div className="form-group" style={{ maxWidth: '400px', marginBottom: 0 }}>
                        <label htmlFor="filterSubject" style={{ marginBottom: '10px' }}>Filter by Subject:</label>
                        <select
                            id="filterSubject"
                            className="select-field"
                            value={filterSubject}
                            onChange={(e) => setFilterSubject(e.target.value)}
                        >
                            <option value="">All Subjects</option>
                            {subjects.map(subject => (
                                <option key={subject._id} value={subject._id}>
                                    {subject.name}
                                </option>
                            ))}
                        </select>
                    </div>
                </div>

                {showForm && (
                    <div className="form-card">
                        <h3>{editingId ? 'Edit Chapter' : 'Add New Chapter'}</h3>

                        {error && <div className="error-message">{error}</div>}

                        <form onSubmit={handleSubmit}>
                            <div className="form-row">
                                <div className="form-group">
                                    <label htmlFor="subject">Subject <span style={{color: '#ef4444'}}>*</span></label>
                                    <select
                                        id="subject"
                                        name="subject"
                                        value={formData.subject}
                                        onChange={handleChange}
                                        className="select-field"
                                        required
                                    >
                                        <option value="">Select Subject</option>
                                        {subjects.map(subject => (
                                            <option key={subject._id} value={subject._id}>
                                                {subject.name}
                                            </option>
                                        ))}
                                    </select>
                                </div>

                                <div className="form-group">
                                    <label htmlFor="chapterNumber">Chapter Number</label>
                                    <input
                                        type="number"
                                        id="chapterNumber"
                                        name="chapterNumber"
                                        value={formData.chapterNumber}
                                        onChange={handleChange}
                                        placeholder="e.g., 1"
                                        className="input-field"
                                        min="1"
                                    />
                                </div>
                            </div>

                            <div className="form-group">
                                <label htmlFor="name">Chapter Name <span style={{color: '#ef4444'}}>*</span></label>
                                <input
                                    type="text"
                                    id="name"
                                    name="name"
                                    value={formData.name}
                                    onChange={handleChange}
                                    placeholder="e.g., Introduction to Algebra"
                                    className="input-field"
                                    required
                                />
                            </div>

                            <div className="form-group">
                                <label htmlFor="description">Description</label>
                                <textarea
                                    id="description"
                                    name="description"
                                    value={formData.description}
                                    onChange={handleChange}
                                    placeholder="Enter optional description"
                                    className="textarea-field"
                                    rows="3"
                                />
                            </div>

                            <div className="form-actions">
                                <button type="submit" className="btn btn-primary" disabled={loading}>
                                    {loading ? 'Saving...' : (editingId ? 'Update' : 'Add')} Chapter
                                </button>
                                <button type="button" onClick={handleCancel} className="btn btn-secondary">
                                    Cancel
                                </button>
                            </div>
                        </form>
                    </div>
                )}

                <div className="table-container">
                    <table className="custom-table">
                        <thead>
                            <tr>
                                <th>Chapter #</th>
                                <th>Chapter Name</th>
                                <th>Subject</th>
                                <th>Description</th>
                                <th>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {chapters.length === 0 ? (
                                <tr>
                                    <td colSpan="5" className="no-data">
                                        No chapters found. Add your first chapter!
                                    </td>
                                </tr>
                            ) : (
                                chapters.map(chapter => (
                                    <tr key={chapter._id}>
                                        <td>{chapter.chapterNumber || '-'}</td>
                                        <td><strong>{chapter.name}</strong></td>
                                        <td>{chapter.subject?.name}</td>
                                        <td>{chapter.description || '-'}</td>
                                        <td className="actions">
                                            <button
                                                onClick={() => handleEdit(chapter)}
                                                className="btn btn-sm btn-edit"
                                            >
                                                Edit
                                            </button>
                                            <button
                                                onClick={() => handleDelete(chapter._id)}
                                                className="btn btn-sm btn-delete"
                                            >
                                                Delete
                                            </button>
                                        </td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
            <Footer />
        </div>
    );
};

export default Chapters;
