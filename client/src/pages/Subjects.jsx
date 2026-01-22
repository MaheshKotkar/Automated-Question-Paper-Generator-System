import { useState, useEffect } from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import api from '../services/api';

const Subjects = () => {
    const [subjects, setSubjects] = useState([]);
    const [showForm, setShowForm] = useState(false);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const [editingId, setEditingId] = useState(null);
    const [formData, setFormData] = useState({
        name: '',
        code: '',
        description: ''
    });

    useEffect(() => {
        fetchSubjects();
    }, []);

    const fetchSubjects = async () => {
        try {
            const response = await api.get('/subjects');
            setSubjects(response.data.data);
        } catch (error) {
            console.error('Error fetching subjects:', error);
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
            if (editingId) {
                await api.put(`/subjects/${editingId}`, formData);
            } else {
                await api.post('/subjects', formData);
            }

            setFormData({ name: '', code: '', description: '' });
            setShowForm(false);
            setEditingId(null);
            fetchSubjects();
        } catch (error) {
            setError(error.response?.data?.message || 'Operation failed');
        } finally {
            setLoading(false);
        }
    };

    const handleEdit = (subject) => {
        setFormData({
            name: subject.name,
            code: subject.code || '',
            description: subject.description || ''
        });
        setEditingId(subject._id);
        setShowForm(true);
    };

    const handleDelete = async (id) => {
        if (!window.confirm('Are you sure you want to delete this subject?')) return;

        try {
            await api.delete(`/subjects/${id}`);
            fetchSubjects();
        } catch (error) {
            alert(error.response?.data?.message || 'Delete failed');
        }
    };

    const handleCancel = () => {
        setFormData({ name: '', code: '', description: '' });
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
                        <h1 className="page-title text-gradient">Subjects</h1>
                        <p className="page-subtitle">Manage your academic subjects</p>
                    </div>
                    <button
                        onClick={() => setShowForm(!showForm)}
                        className="btn btn-primary"
                    >
                        {showForm ? 'Cancel' : '+ Add Subject'}
                    </button>
                </div>

                {showForm && (
                    <div className="form-card">
                        <h3>{editingId ? 'Edit Subject' : 'Add New Subject'}</h3>

                        {error && <div className="error-message">{error}</div>}

                        <form onSubmit={handleSubmit}>
                            <div className="form-row">
                                <div className="form-group">
                                    <label htmlFor="name">Subject Name <span style={{color: '#ef4444'}}>*</span></label>
                                    <input
                                        type="text"
                                        id="name"
                                        name="name"
                                        value={formData.name}
                                        onChange={handleChange}
                                        placeholder="e.g., Mathematics"
                                        className="input-field"
                                        required
                                    />
                                </div>

                                <div className="form-group">
                                    <label htmlFor="code">Subject Code</label>
                                    <input
                                        type="text"
                                        id="code"
                                        name="code"
                                        value={formData.code}
                                        onChange={handleChange}
                                        placeholder="e.g., MATH101"
                                        className="input-field"
                                    />
                                </div>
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
                                    {loading ? 'Saving...' : (editingId ? 'Update' : 'Add')} Subject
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
                                <th>Subject Name</th>
                                <th>Code</th>
                                <th>Description</th>
                                <th>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {subjects.length === 0 ? (
                                <tr>
                                    <td colSpan="4" className="no-data">
                                        No subjects found. Add your first subject!
                                    </td>
                                </tr>
                            ) : (
                                subjects.map(subject => (
                                    <tr key={subject._id}>
                                        <td><strong>{subject.name}</strong></td>
                                        <td>{subject.code || '-'}</td>
                                        <td>{subject.description || '-'}</td>
                                        <td className="actions">
                                            <button
                                                onClick={() => handleEdit(subject)}
                                                className="btn btn-sm btn-edit"
                                            >
                                                Edit
                                            </button>
                                            <button
                                                onClick={() => handleDelete(subject._id)}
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

export default Subjects;
