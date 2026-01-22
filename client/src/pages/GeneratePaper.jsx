import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import api from '../services/api';

const GeneratePaper = () => {
    const [subjects, setSubjects] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        title: '',
        subject: '',
        totalMarks: '',
        // Institutional Details
        instituteName: '',
        collegeCode: '',
        examType: 'ESE',
        year: new Date().getFullYear(),
        branch: '',
        day: '',
        date: '',
        time: '3:00 PM to 5:00 PM',
        maxPages: '02',
        // Paper Pattern
        sections: [
            {
                name: 'Section A',
                marks: '',
                questionType: 'MCQ',
                difficulty: 'Medium',
                numberOfQuestions: ''
            }
        ]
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

    const handleSectionChange = (index, field, value) => {
        const newSections = [...formData.sections];
        if (field.includes('.')) {
            const [parent, child] = field.split('.');
            newSections[index][parent][child] = Number(value);
        } else {
            newSections[index][field] = value;
        }
        setFormData({ ...formData, sections: newSections });
    };

    const addSection = () => {
        setFormData({
            ...formData,
            sections: [
                ...formData.sections,
                {
                    name: `Section ${String.fromCharCode(65 + formData.sections.length)}`,
                    marks: '',
                    questionType: 'Short',
                    difficulty: 'Medium',
                    numberOfQuestions: ''
                }
            ]
        });
    };

    const removeSection = (index) => {
        const newSections = formData.sections.filter((_, i) => i !== index);
        setFormData({ ...formData, sections: newSections });
    };

    const validateForm = () => {
        // Check total marks match
        const sectionMarksSum = formData.sections.reduce((sum, section) => sum + Number(section.marks || 0), 0);
        if (sectionMarksSum !== Number(formData.totalMarks)) {
            setError(`Section marks (${sectionMarksSum}) must equal total marks (${formData.totalMarks})`);
            return false;
        }

        // Check all required section fields
        for (let i = 0; i < formData.sections.length; i++) {
            const section = formData.sections[i];
            if (!section.marks || !section.numberOfQuestions) {
                setError(`${section.name}: Please provide marks and number of questions`);
                return false;
            }
            if (Number(section.numberOfQuestions) < 1) {
                setError(`${section.name}: Number of questions must be at least 1`);
                return false;
            }
        }

        return true;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');

        if (!validateForm()) {
            return;
        }

        setLoading(true);

        try {
            const payload = {
                title: formData.title,
                subject: formData.subject,
                totalMarks: Number(formData.totalMarks),
                pattern: {
                    sections: formData.sections.map(section => ({
                        name: section.name,
                        marks: Number(section.marks),
                        questionType: section.questionType,
                        difficulty: section.difficulty,
                        numberOfQuestions: Number(section.numberOfQuestions)
                    }))
                }
            };

            const response = await api.post('/question-papers/generate', payload);

            if (response.data.success) {
                const paperId = response.data.data._id;
                navigate(`/preview/${paperId}`);
            }
        } catch (error) {
            setError(error.response?.data?.message || error.response?.data?.errors?.join(', ') || 'Generation failed');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="app-container">
            <Navbar />

            <div className="page-content animate-slide-up">
                <div className="page-header text-center">
                    <h1 className="page-title text-gradient">Generate Question Paper</h1>
                    <p className="page-subtitle">Configure your exam pattern and generate papers instantly</p>
                </div>

                <div className="form-card" style={{ maxWidth: '1000px', margin: '0 auto' }}>
                    {error && <div className="error-message">{error}</div>}

                    <form onSubmit={handleSubmit}>
                        {/* Institutional Details Section */}
                        <div style={{ marginBottom: '32px', paddingBottom: '32px', borderBottom: '2px solid #f0f1f3' }}>
                            <h3 style={{ fontSize: '20px', fontWeight: 700, marginBottom: '24px', color: '#1f2937' }}>📋 Institutional Details</h3>
                            
                            <div className="form-row">
                                <div className="form-group">
                                    <label htmlFor="instituteName">Institute/College Name <span style={{color: '#ef4444'}}>*</span></label>
                                    <input
                                        type="text"
                                        id="instituteName"
                                        name="instituteName"
                                        className="input-field"
                                        value={formData.instituteName}
                                        onChange={handleChange}
                                        placeholder="e.g., Vishwakarma Institute of Technology"
                                        required
                                    />
                                </div>

                                <div className="form-group">
                                    <label htmlFor="collegeCode">College Code</label>
                                    <input
                                        type="text"
                                        id="collegeCode"
                                        name="collegeCode"
                                        className="input-field"
                                        value={formData.collegeCode}
                                        onChange={handleChange}
                                        placeholder="e.g., PUNE - 411037"
                                    />
                                </div>
                            </div>

                            <div className="form-row">
                                <div className="form-group">
                                    <label htmlFor="branch">Branch/Stream <span style={{color: '#ef4444'}}>*</span></label>
                                    <input
                                        type="text"
                                        id="branch"
                                        name="branch"
                                        className="input-field"
                                        value={formData.branch}
                                        onChange={handleChange}
                                        placeholder="e.g., SYCommon-CS/ENTC/IC/AI/IT"
                                        required
                                    />
                                </div>

                                <div className="form-group">
                                    <label htmlFor="year">Year <span style={{color: '#ef4444'}}>*</span></label>
                                    <input
                                        type="text"
                                        id="year"
                                        name="year"
                                        className="input-field"
                                        value={formData.year}
                                        onChange={handleChange}
                                        placeholder="e.g., 2022-23"
                                        required
                                    />
                                </div>

                                <div className="form-group">
                                    <label htmlFor="examType">Exam Type <span style={{color: '#ef4444'}}>*</span></label>
                                    <select
                                        id="examType"
                                        name="examType"
                                        className="select-field"
                                        value={formData.examType}
                                        onChange={handleChange}
                                        required
                                    >
                                        <option value="ESE">ESE (End Semester)</option>
                                        <option value="MSE">MSE (Mid Semester)</option>
                                        <option value="Quiz">Quiz</option>
                                        <option value="Assignment">Assignment</option>
                                    </select>
                                </div>
                            </div>

                            <div className="form-row">
                                <div className="form-group">
                                    <label htmlFor="day">Day of Exam</label>
                                    <input
                                        type="text"
                                        id="day"
                                        name="day"
                                        className="input-field"
                                        value={formData.day}
                                        onChange={handleChange}
                                        placeholder="e.g., Friday"
                                    />
                                </div>

                                <div className="form-group">
                                    <label htmlFor="date">Date of Exam</label>
                                    <input
                                        type="text"
                                        id="date"
                                        name="date"
                                        className="input-field"
                                        value={formData.date}
                                        onChange={handleChange}
                                        placeholder="e.g., 12-May-2023"
                                    />
                                </div>

                                <div className="form-group">
                                    <label htmlFor="time">Time</label>
                                    <input
                                        type="text"
                                        id="time"
                                        name="time"
                                        className="input-field"
                                        value={formData.time}
                                        onChange={handleChange}
                                        placeholder="e.g., 3:00pm To 5:00pm"
                                    />
                                </div>
                            </div>

                            <div className="form-row">
                                <div className="form-group">
                                    <label htmlFor="maxPages">Total Pages</label>
                                    <input
                                        type="text"
                                        id="maxPages"
                                        name="maxPages"
                                        className="input-field"
                                        value={formData.maxPages}
                                        onChange={handleChange}
                                        placeholder="e.g., 02"
                                    />
                                </div>
                            </div>
                        </div>

                        {/* Paper Details Section */}
                        <div style={{ marginBottom: '32px' }}>
                            <h3 style={{ fontSize: '20px', fontWeight: 700, marginBottom: '24px', color: '#1f2937' }}>📄 Paper Details</h3>
                            
                            <div className="form-row">
                                <div className="form-group">
                                    <label htmlFor="title">Paper Title <span style={{color: '#ef4444'}}>*</span></label>
                                    <input
                                        type="text"
                                        id="title"
                                        name="title"
                                        className="input-field"
                                        value={formData.title}
                                        onChange={handleChange}
                                        placeholder="e.g., Question Paper"
                                        required
                                    />
                                </div>

                                <div className="form-group">
                                    <label htmlFor="subject">Subject <span style={{color: '#ef4444'}}>*</span></label>
                                    <select
                                        id="subject"
                                        name="subject"
                                        className="select-field"
                                        value={formData.subject}
                                        onChange={handleChange}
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
                                    <label htmlFor="totalMarks">Total Marks <span style={{color: '#ef4444'}}>*</span></label>
                                    <input
                                        type="number"
                                        id="totalMarks"
                                        name="totalMarks"
                                        className="input-field"
                                        value={formData.totalMarks}
                                        onChange={handleChange}
                                        min="1"
                                        placeholder="e.g., 60"
                                        required
                                    />
                                </div>
                            </div>
                        </div>

                        <div className="sections-container" style={{ marginTop: '32px' }}>
                            <h3 style={{ fontSize: '20px', fontWeight: 700, marginBottom: '24px', paddingBottom: '16px', borderBottom: '2px solid #f0f1f3' }}>Sections Pattern</h3>

                            {formData.sections.map((section, index) => (
                                <div key={index} className="section-card" style={{ background: '#f9fafb', border: '1px solid #e5e7eb', borderRadius: '8px', padding: '24px', marginBottom: '24px' }}>
                                    <div className="section-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px', paddingBottom: '16px', borderBottom: '1px solid #e5e7eb' }}>
                                        <h4 style={{ fontSize: '16px', fontWeight: 600, margin: 0 }}>{section.name}</h4>
                                        {formData.sections.length > 1 && (
                                            <button
                                                type="button"
                                                onClick={() => removeSection(index)}
                                                className="btn btn-sm btn-delete"
                                            >
                                                Remove
                                            </button>
                                        )}
                                    </div>

                                    <div className="form-row">
                                        <div className="form-group">
                                            <label>Section Name <span style={{color: '#ef4444'}}>*</span></label>
                                            <input
                                                type="text"
                                                value={section.name}
                                                onChange={(e) => handleSectionChange(index, 'name', e.target.value)}
                                                className="input-field"
                                                required
                                            />
                                        </div>

                                        <div className="form-group">
                                            <label>Marks <span style={{color: '#ef4444'}}>*</span></label>
                                            <input
                                                type="number"
                                                value={section.marks}
                                                onChange={(e) => handleSectionChange(index, 'marks', e.target.value)}
                                                className="input-field"
                                                min="1"
                                                required
                                            />
                                        </div>

                                        <div className="form-group">
                                            <label>Question Type <span style={{color: '#ef4444'}}>*</span></label>
                                            <select
                                                value={section.questionType}
                                                onChange={(e) => handleSectionChange(index, 'questionType', e.target.value)}
                                                className="select-field"
                                                required
                                            >
                                                <option value="MCQ">MCQ</option>
                                                <option value="Short">Short Answer</option>
                                                <option value="Long">Long Answer</option>
                                            </select>
                                        </div>
                                    </div>

                                    <div className="difficulty-section" style={{ marginTop: '20px', paddingTop: '20px', borderTop: '1px solid #e5e7eb' }}>
                                        <label style={{ display: 'block', marginBottom: '16px', fontWeight: 600 }}>💡 Difficulty Level & Question Count</label>
                                        <div className="form-row">
                                            <div className="form-group">
                                                <label>Difficulty Level <span style={{color: '#ef4444'}}>*</span></label>
                                                <select
                                                    value={section.difficulty}
                                                    onChange={(e) => handleSectionChange(index, 'difficulty', e.target.value)}
                                                    className="select-field"
                                                    required
                                                >
                                                    <option value="Easy">Easy</option>
                                                    <option value="Medium">Medium</option>
                                                    <option value="Hard">Hard</option>
                                                </select>
                                            </div>

                                            <div className="form-group">
                                                <label>Number of Questions <span style={{color: '#ef4444'}}>*</span></label>
                                                <input
                                                    type="number"
                                                    value={section.numberOfQuestions}
                                                    onChange={(e) => handleSectionChange(index, 'numberOfQuestions', e.target.value)}
                                                    className="input-field"
                                                    min="1"
                                                    placeholder="e.g., 5"
                                                    required
                                                />
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            ))}

                            <button type="button" onClick={addSection} className="btn btn-secondary" style={{ marginBottom: '28px' }}>
                                + Add Section
                            </button>
                        </div>

                        <div className="form-actions">
                            <button type="submit" className="btn btn-primary btn-lg" disabled={loading}>
                                {loading ? 'Generating Paper...' : '🎯 Generate Question Paper'}
                            </button>
                        </div>
                    </form>
                </div>
            </div>
            <Footer />
        </div>
    );
};

export default GeneratePaper;
