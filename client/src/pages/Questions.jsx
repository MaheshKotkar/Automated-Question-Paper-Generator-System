import { useState, useEffect } from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import api from '../services/api';

const Questions = () => {
    const [questions, setQuestions] = useState([]);
    const [subjects, setSubjects] = useState([]);
    const [chapters, setChapters] = useState([]);
    const [showForm, setShowForm] = useState(false);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const [editingId, setEditingId] = useState(null);

    const [filters, setFilters] = useState({
        subject: '',
        chapter: '',
        difficulty: '',
        questionType: ''
    });

    const [formData, setFormData] = useState({
        questionText: '',
        subject: '',
        chapter: '',
        difficulty: 'Easy',
        marks: '1',
        questionType: 'MCQ',
        options: ['', ''],
        correctAnswer: '',
        diagram: null,
        diagramPreview: null
    });

    useEffect(() => {
        fetchSubjects();
        fetchQuestions();
    }, []);

    useEffect(() => {
        if (formData.subject) {
            fetchChaptersBySubject(formData.subject);
        }
    }, [formData.subject]);

    useEffect(() => {
        applyFilters();
    }, [filters]);

    const fetchSubjects = async () => {
        try {
            const response = await api.get('/subjects');
            setSubjects(response.data.data);
        } catch (error) {
            console.error('Error fetching subjects:', error);
        }
    };

    const fetchChaptersBySubject = async (subjectId) => {
        try {
            const response = await api.get(`/chapters?subject=${subjectId}`);
            setChapters(response.data.data);
        } catch (error) {
            console.error('Error fetching chapters:', error);
        }
    };

    const fetchQuestions = async () => {
        try {
            const response = await api.get('/questions');
            setQuestions(response.data.data);
        } catch (error) {
            console.error('Error fetching questions:', error);
        }
    };

    const applyFilters = async () => {
        try {
            const params = new URLSearchParams();
            if (filters.subject) params.append('subject', filters.subject);
            if (filters.chapter) params.append('chapter', filters.chapter);
            if (filters.difficulty) params.append('difficulty', filters.difficulty);
            if (filters.questionType) params.append('questionType', filters.questionType);

            const response = await api.get(`/questions?${params.toString()}`);
            setQuestions(response.data.data);
        } catch (error) {
            console.error('Error filtering questions:', error);
        }
    };

    const handleFilterChange = (e) => {
        setFilters({
            ...filters,
            [e.target.name]: e.target.value
        });
    };

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData({
            ...formData,
            [name]: value
        });
    };

    const handleDiagramUpload = (e) => {
        const file = e.target.files[0];
        if (file) {
            // Check file type
            const allowedTypes = ['image/jpeg', 'image/png', 'image/gif', 'image/webp'];
            if (!allowedTypes.includes(file.type)) {
                alert('Please upload a valid image file (JPG, PNG, GIF, WebP)');
                return;
            }

            // Check file size (max 5MB)
            if (file.size > 5 * 1024 * 1024) {
                alert('File size should be less than 5MB');
                return;
            }

            // Create preview
            const reader = new FileReader();
            reader.onload = (event) => {
                setFormData({
                    ...formData,
                    diagram: file,
                    diagramPreview: event.target.result
                });
            };
            reader.readAsDataURL(file);
        }
    };

    const removeDiagram = () => {
        setFormData({
            ...formData,
            diagram: null,
            diagramPreview: null
        });
    };

    const handleOptionChange = (index, value) => {
        const newOptions = [...formData.options];
        newOptions[index] = value;
        setFormData({ ...formData, options: newOptions });
    };

    const addOption = () => {
        setFormData({
            ...formData,
            options: [...formData.options, '']
        });
    };

    const removeOption = (index) => {
        const newOptions = formData.options.filter((_, i) => i !== index);
        setFormData({ ...formData, options: newOptions });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');

        // Client-side validation
        if (!formData.questionText.trim()) {
            setError('Question text is required');
            setLoading(false);
            return;
        }
        if (!formData.subject) {
            setError('Please select a subject');
            setLoading(false);
            return;
        }
        if (!formData.chapter) {
            setError('Please select a chapter');
            setLoading(false);
            return;
        }
        if (formData.questionType === 'MCQ') {
            const validOptions = formData.options.filter(opt => opt.trim() !== '');
            if (validOptions.length < 2) {
                setError('Please provide at least 2 options for MCQ');
                setLoading(false);
                return;
            }
        }

        try {
            // Use FormData to handle file upload
            const submitData = new FormData();
            submitData.append('questionText', formData.questionText.trim());
            submitData.append('subject', formData.subject);
            submitData.append('chapter', formData.chapter);
            submitData.append('difficulty', formData.difficulty);
            submitData.append('marks', Number(formData.marks));
            submitData.append('questionType', formData.questionType);
            
            if (formData.correctAnswer.trim()) {
                submitData.append('correctAnswer', formData.correctAnswer.trim());
            }
            
            // Add options if MCQ - send as JSON array
            if (formData.questionType === 'MCQ') {
                const filteredOptions = formData.options.filter(opt => opt.trim() !== '');
                submitData.append('options', JSON.stringify(filteredOptions));
            }

            // Add diagram if present
            if (formData.diagram) {
                submitData.append('diagram', formData.diagram);
            }

            if (editingId) {
                await api.put(`/questions/${editingId}`, submitData, {
                    headers: { 'Content-Type': 'multipart/form-data' }
                });
            } else {
                await api.post('/questions', submitData, {
                    headers: { 'Content-Type': 'multipart/form-data' }
                });
            }

            resetForm();
            fetchQuestions();
        } catch (error) {
            setError(error.response?.data?.message || 'Operation failed');
        } finally {
            setLoading(false);
        }
    };

    const handleEdit = (question) => {
        setFormData({
            questionText: question.questionText,
            subject: question.subject._id,
            chapter: question.chapter._id,
            difficulty: question.difficulty,
            marks: question.marks.toString(),
            questionType: question.questionType,
            options: question.options && question.options.length > 0 ? question.options : ['', ''],
            correctAnswer: question.correctAnswer || ''
        });
        setEditingId(question._id);
        setShowForm(true);
        fetchChaptersBySubject(question.subject._id);
    };

    const handleDelete = async (id) => {
        if (!window.confirm('Are you sure you want to delete this question?')) return;

        try {
            await api.delete(`/questions/${id}`);
            fetchQuestions();
        } catch (error) {
            alert(error.response?.data?.message || 'Delete failed');
        }
    };

    const resetForm = () => {
        setFormData({
            questionText: '',
            subject: '',
            chapter: '',
            difficulty: 'Easy',
            marks: '1',
            questionType: 'MCQ',
            options: ['', ''],
            correctAnswer: '',
            diagram: null,
            diagramPreview: null
        });
        setEditingId(null);
        setShowForm(false);
        setError('');
        setChapters([]);
    };

    return (
        <div className="app-container">
            <Navbar />

            <div className="page-content animate-fade-in">
                <div className="page-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div>
                        <h1 className="page-title text-gradient">Question Bank</h1>
                        <p className="page-subtitle">Manage and organize your repository of questions</p>
                    </div>
                    <button
                        onClick={() => setShowForm(!showForm)}
                        className="btn btn-primary"
                    >
                        {showForm ? 'Cancel' : '+ Add Question'}
                    </button>
                </div>

                {/* Filters */}
                <div className="glass-card" style={{ marginBottom: '30px', padding: '20px' }}>
                    <div className="filter-bar" style={{ display: 'flex', gap: '20px', alignItems: 'flex-end', flexWrap: 'wrap', background: 'transparent', padding: 0, boxShadow: 'none' }}>
                        <div className="form-group" style={{ marginBottom: 0, flex: 1, minWidth: '200px' }}>
                            <label style={{ marginBottom: '10px' }}>Subject:</label>
                            <select name="subject" className="select-field" value={filters.subject} onChange={handleFilterChange}>
                                <option value="">All Subjects</option>
                                {subjects.map(s => (
                                    <option key={s._id} value={s._id}>{s.name}</option>
                                ))}
                            </select>
                        </div>

                        <div className="form-group" style={{ marginBottom: 0, flex: 1, minWidth: '200px' }}>
                            <label style={{ marginBottom: '10px' }}>Difficulty:</label>
                            <select name="difficulty" className="select-field" value={filters.difficulty} onChange={handleFilterChange}>
                                <option value="">All Difficulties</option>
                                <option value="Easy">Easy</option>
                                <option value="Medium">Medium</option>
                                <option value="Hard">Hard</option>
                            </select>
                        </div>

                        <div className="form-group" style={{ marginBottom: 0, flex: 1, minWidth: '200px' }}>
                            <label style={{ marginBottom: '10px' }}>Type:</label>
                            <select name="questionType" className="select-field" value={filters.questionType} onChange={handleFilterChange}>
                                <option value="">All Types</option>
                                <option value="MCQ">MCQ</option>
                                <option value="Short">Short Answer</option>
                                <option value="Long">Long Answer</option>
                            </select>
                        </div>

                        <button onClick={() => setFilters({ subject: '', chapter: '', difficulty: '', questionType: '' })} className="btn btn-secondary" style={{ height: '48px' }}>
                            Clear Filters
                        </button>
                    </div>
                </div>

                {showForm && (
                    <div className="form-card">
                        <h3>{editingId ? 'Edit Question' : 'Add New Question'}</h3>

                        {error && <div className="error-message">{error}</div>}

                        <form onSubmit={handleSubmit}>
                            <div className="form-row">
                                <div className="form-group">
                                    <label htmlFor="subject">Subject <span style={{color: '#ef4444'}}>*</span></label>
                                    <select id="subject" name="subject" value={formData.subject} onChange={handleChange} className="select-field" required>
                                        <option value="">Select Subject</option>
                                        {subjects.map(s => (
                                            <option key={s._id} value={s._id}>{s.name}</option>
                                        ))}
                                    </select>
                                </div>

                                <div className="form-group">
                                    <label htmlFor="chapter">Chapter <span style={{color: '#ef4444'}}>*</span></label>
                                    <select id="chapter" name="chapter" value={formData.chapter} onChange={handleChange} className="select-field" required disabled={!formData.subject}>
                                        <option value="">Select Chapter</option>
                                        {chapters.map(c => (
                                            <option key={c._id} value={c._id}>{c.name}</option>
                                        ))}
                                    </select>
                                </div>
                            </div>

                            <div className="form-group">
                                <label htmlFor="questionText">Question Text <span style={{color: '#ef4444'}}>*</span></label>
                                <textarea
                                    id="questionText"
                                    name="questionText"
                                    value={formData.questionText}
                                    onChange={handleChange}
                                    placeholder="Enter the question"
                                    className="textarea-field"
                                    rows="3"
                                    required
                                />
                            </div>

                            <div className="form-row">
                                <div className="form-group">
                                    <label htmlFor="questionType">Question Type <span style={{color: '#ef4444'}}>*</span></label>
                                    <select id="questionType" name="questionType" value={formData.questionType} onChange={handleChange} className="select-field" required>
                                        <option value="MCQ">MCQ</option>
                                        <option value="Short">Short Answer</option>
                                        <option value="Long">Long Answer</option>
                                    </select>
                                </div>

                                <div className="form-group">
                                    <label htmlFor="difficulty">Difficulty <span style={{color: '#ef4444'}}>*</span></label>
                                    <select id="difficulty" name="difficulty" value={formData.difficulty} onChange={handleChange} className="select-field" required>
                                        <option value="Easy">Easy</option>
                                        <option value="Medium">Medium</option>
                                        <option value="Hard">Hard</option>
                                    </select>
                                </div>

                                <div className="form-group">
                                    <label htmlFor="marks">Marks <span style={{color: '#ef4444'}}>*</span></label>
                                    <input
                                        type="number"
                                        id="marks"
                                        name="marks"
                                        value={formData.marks}
                                        onChange={handleChange}
                                        className="input-field"
                                        min="1"
                                        required
                                    />
                                </div>
                            </div>

                            {formData.questionType === 'MCQ' && (
                                <div className="form-group">
                                    <label>Options <span style={{color: '#ef4444'}}>*</span></label>
                                    <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                                        {formData.options.map((option, index) => (
                                            <div key={index} style={{ display: 'flex', gap: '12px', alignItems: 'flex-end' }}>
                                                <input
                                                    type="text"
                                                    value={option}
                                                    onChange={(e) => handleOptionChange(index, e.target.value)}
                                                    placeholder={`Option ${index + 1}`}
                                                    className="input-field"
                                                    style={{ flex: 1, marginBottom: 0 }}
                                                    required
                                                />
                                                {formData.options.length > 2 && (
                                                    <button type="button" onClick={() => removeOption(index)} className="btn btn-sm btn-delete">
                                                        Remove
                                                    </button>
                                                )}
                                            </div>
                                        ))}
                                        <button type="button" onClick={addOption} className="btn btn-sm btn-secondary" style={{ alignSelf: 'flex-start' }}>
                                            + Add Option
                                        </button>
                                    </div>
                                </div>
                            )}

                            <div className="form-group">
                                <label htmlFor="correctAnswer">Correct Answer (Optional)</label>
                                <input
                                    type="text"
                                    id="correctAnswer"
                                    name="correctAnswer"
                                    value={formData.correctAnswer}
                                    onChange={handleChange}
                                    placeholder="Optional answer key"
                                    className="input-field"
                                />
                            </div>

                            <div className="form-group">
                                <label htmlFor="diagram">Upload Diagram/Chart/Table (Optional)</label>
                                <p style={{ fontSize: '12px', color: '#666', margin: '0 0 10px 0' }}>
                                    Supported formats: JPG, PNG, GIF, WebP (Max 5MB)
                                </p>
                                <input
                                    type="file"
                                    id="diagram"
                                    accept="image/*"
                                    onChange={handleDiagramUpload}
                                    className="input-field"
                                    style={{ padding: '10px 16px', cursor: 'pointer' }}
                                />
                                
                                {formData.diagramPreview && (
                                    <div style={{ marginTop: '16px', paddingTop: '16px', borderTop: '1px solid #e5e7eb' }}>
                                        <div style={{ marginBottom: '12px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                            <label style={{ fontWeight: '600', marginBottom: 0 }}>Diagram Preview:</label>
                                            <button
                                                type="button"
                                                onClick={removeDiagram}
                                                className="btn btn-sm btn-delete"
                                            >
                                                Remove Diagram
                                            </button>
                                        </div>
                                        <img
                                            src={formData.diagramPreview}
                                            alt="Diagram preview"
                                            style={{
                                                maxWidth: '100%',
                                                maxHeight: '300px',
                                                border: '1px solid #e5e7eb',
                                                borderRadius: '8px',
                                                padding: '8px'
                                            }}
                                        />
                                    </div>
                                )}
                            </div>

                            <div className="form-actions">
                                <button type="submit" className="btn btn-primary" disabled={loading}>
                                    {loading ? 'Saving...' : (editingId ? 'Update' : 'Add')} Question
                                </button>
                                <button type="button" onClick={resetForm} className="btn btn-secondary">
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
                                <th>Question</th>
                                <th>Subject</th>
                                <th>Chapter</th>
                                <th>Type</th>
                                <th>Difficulty</th>
                                <th>Marks</th>
                                <th>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {questions.length === 0 ? (
                                <tr>
                                    <td colSpan="7" className="no-data">
                                        No questions found. Add your first question!
                                    </td>
                                </tr>
                            ) : (
                                questions.map(question => (
                                    <tr key={question._id}>
                                        <td className="question-text">{question.questionText}</td>
                                        <td>{question.subject?.name}</td>
                                        <td>{question.chapter?.name}</td>
                                        <td><span className="badge badge-type">{question.questionType}</span></td>
                                        <td><span className={`badge badge-${question.difficulty.toLowerCase()}`}>{question.difficulty}</span></td>
                                        <td>{question.marks}</td>
                                        <td className="actions">
                                            <button onClick={() => handleEdit(question)} className="btn btn-sm btn-edit">
                                                Edit
                                            </button>
                                            <button onClick={() => handleDelete(question._id)} className="btn btn-sm btn-delete">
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

export default Questions;
