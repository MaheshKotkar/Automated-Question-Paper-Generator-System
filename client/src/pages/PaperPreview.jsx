import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import api from '../services/api';
import { generateInstitutionalPDFFromHTML } from '../utils/pdfGenerator';

const PaperPreview = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [paper, setPaper] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [editMode, setEditMode] = useState(false);
    const [institutionalDetails, setInstitutionalDetails] = useState({
        instituteName: '',
        collegeCode: '',
        examType: 'ESE',
        year: new Date().getFullYear(),
        branch: '',
        day: '',
        date: '',
        time: '3:00 PM to 5:00 PM',
        maxPages: '02'
    });

    useEffect(() => {
        fetchPaper();
    }, [id]);

    const fetchPaper = async () => {
        try {
            const response = await api.get(`/question-papers/${id}`);
            const paperData = response.data.data;
            setPaper(paperData);
            
            // Initialize institutional details from paper or defaults
            if (paperData.institutionalDetails) {
                setInstitutionalDetails(paperData.institutionalDetails);
            } else {
                setInstitutionalDetails({
                    instituteName: 'Your Institute Name',
                    collegeCode: '',
                    examType: 'ESE',
                    year: new Date().getFullYear(),
                    branch: '',
                    day: new Date().toLocaleDateString('en-US', { weekday: 'long' }),
                    date: new Date().toLocaleDateString('en-GB'),
                    time: '3:00 PM to 5:00 PM',
                    maxPages: '02'
                });
            }
        } catch (error) {
            setError(error.response?.data?.message || 'Failed to load question paper');
        } finally {
            setLoading(false);
        }
    };

    const handleDetailsChange = (field, value) => {
        setInstitutionalDetails(prev => ({
            ...prev,
            [field]: value
        }));
    };

    const handleDownloadPDF = () => {
        if (paper) {
            const filename = `${institutionalDetails.instituteName.replace(/\s+/g, '_')}_${paper.subject?.name?.replace(/\s+/g, '_')}_${new Date().getTime()}.pdf`;
            generateInstitutionalPDFFromHTML('institutional-paper-content', filename);
        }
    };

    if (loading) {
        return (
            <div className="app-container">
                <Navbar />
                <div className="loading-container">
                    <div className="loading-spinner"></div>
                    <p>Loading question paper...</p>
                </div>
            </div>
        );
    }

    if (error) {
        return (
            <div className="app-container">
                <Navbar />
                <div className="page-content">
                    <div className="error-message">{error}</div>
                    <button onClick={() => navigate('/history')} className="btn btn-primary">
                        Back to History
                    </button>
                </div>
            </div>
        );
    }

    return (
        <div className="app-container">
            <Navbar />

            <div className="page-content animate-slide-up">
                <div className="page-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div>
                        <h1 className="page-title text-gradient">Paper Preview</h1>
                        <p className="page-subtitle">Review & customize your question paper</p>
                    </div>
                    <div className="button-group" style={{ display: 'flex', gap: '12px' }}>
                        <button onClick={() => setEditMode(!editMode)} className="btn btn-secondary">
                            {editMode ? '✓ Done' : '✏️ Edit Details'}
                        </button>
                        <button onClick={handleDownloadPDF} className="btn btn-primary">
                            📥 Download PDF
                        </button>
                        <button onClick={() => navigate('/history')} className="btn btn-secondary">
                            ← Back
                        </button>
                    </div>
                </div>

                {/* Institutional Details Editor */}
                {editMode && (
                    <div className="form-card" style={{ marginBottom: '30px' }}>
                        <h3>Edit Institutional Details</h3>
                        <div className="form-row">
                            <div className="form-group">
                                <label>Institute Name</label>
                                <input
                                    type="text"
                                    className="input-field"
                                    value={institutionalDetails.instituteName}
                                    onChange={(e) => handleDetailsChange('instituteName', e.target.value)}
                                />
                            </div>
                            <div className="form-group">
                                <label>College Code</label>
                                <input
                                    type="text"
                                    className="input-field"
                                    value={institutionalDetails.collegeCode}
                                    onChange={(e) => handleDetailsChange('collegeCode', e.target.value)}
                                />
                            </div>
                        </div>
                        <div className="form-row">
                            <div className="form-group">
                                <label>Branch</label>
                                <input
                                    type="text"
                                    className="input-field"
                                    value={institutionalDetails.branch}
                                    onChange={(e) => handleDetailsChange('branch', e.target.value)}
                                />
                            </div>
                            <div className="form-group">
                                <label>Year</label>
                                <input
                                    type="text"
                                    className="input-field"
                                    value={institutionalDetails.year}
                                    onChange={(e) => handleDetailsChange('year', e.target.value)}
                                />
                            </div>
                            <div className="form-group">
                                <label>Exam Type</label>
                                <select
                                    className="select-field"
                                    value={institutionalDetails.examType}
                                    onChange={(e) => handleDetailsChange('examType', e.target.value)}
                                >
                                    <option value="ESE">ESE</option>
                                    <option value="MSE">MSE</option>
                                    <option value="Quiz">Quiz</option>
                                </select>
                            </div>
                        </div>
                        <div className="form-row">
                            <div className="form-group">
                                <label>Day</label>
                                <input
                                    type="text"
                                    className="input-field"
                                    value={institutionalDetails.day}
                                    onChange={(e) => handleDetailsChange('day', e.target.value)}
                                />
                            </div>
                            <div className="form-group">
                                <label>Date</label>
                                <input
                                    type="text"
                                    className="input-field"
                                    value={institutionalDetails.date}
                                    onChange={(e) => handleDetailsChange('date', e.target.value)}
                                />
                            </div>
                            <div className="form-group">
                                <label>Time</label>
                                <input
                                    type="text"
                                    className="input-field"
                                    value={institutionalDetails.time}
                                    onChange={(e) => handleDetailsChange('time', e.target.value)}
                                />
                            </div>
                            <div className="form-group">
                                <label>Total Pages</label>
                                <input
                                    type="text"
                                    className="input-field"
                                    value={institutionalDetails.maxPages}
                                    onChange={(e) => handleDetailsChange('maxPages', e.target.value)}
                                    placeholder="e.g., 02"
                                />
                            </div>
                        </div>
                    </div>
                )}

                {/* Institutional Paper Preview */}
                <div id="institutional-paper-content" className="institutional-paper" style={{ margin: '20px', padding: '20px', backgroundColor: '#fff' }}>
                    {/* Header Section */}
                    <div className="paper-header-section">
                        <table style={{ width: '100%', marginBottom: '10px' }}>
                            <tbody>
                                <tr>
                                    <td style={{ textAlign: 'left', width: '60%' }}>
                                        <h2 style={{ fontSize: '16px', fontWeight: 'bold', margin: '0 0 4px 0', letterSpacing: '0.5px' }}>
                                            {institutionalDetails.instituteName}
                                        </h2>
                                        <p style={{ fontSize: '12px', margin: '0', color: '#555' }}>
                                            {institutionalDetails.collegeCode}
                                        </p>
                                    </td>
                                    <td style={{ textAlign: 'right', width: '40%', verticalAlign: 'top' }}>
                                        <div style={{ fontSize: '13px', fontWeight: '600', marginBottom: '4px' }}>
                                            Reg.No. <span style={{ border: '1px solid #000', padding: '2px 8px', display: 'inline-block', minWidth: '60px' }}></span>
                                        </div>
                                    </td>
                                </tr>
                            </tbody>
                        </table>
                        
                        <div style={{ borderTop: '2px solid #000', borderBottom: '2px solid #000', padding: '10px 0', marginBottom: '15px', textAlign: 'center' }}>
                            <h3 style={{ fontSize: '14px', fontWeight: 'bold', margin: '0' }}>Title: Question Paper</h3>
                            <p style={{ fontSize: '12px', margin: '4px 0', fontWeight: '600' }}>FF No. 868 - Issue 01 : Rev No. 00 : Dt. 01/08/22</p>
                        </div>

                        {/* Exam Details Table */}
                        <table style={{ width: '100%', marginBottom: '15px', fontSize: '12px', borderCollapse: 'collapse' }}>
                            <tbody>
                                <tr>
                                    <td style={{ paddingRight: '40px' }}><strong>Examination:</strong> {institutionalDetails.examType}</td>
                                    <td style={{ paddingRight: '40px' }}><strong>Year:</strong> {institutionalDetails.year}</td>
                                    <td><strong>Total Pages:</strong> {institutionalDetails.maxPages}</td>
                                </tr>
                                <tr style={{ paddingTop: '8px' }}>
                                    <td style={{ paddingRight: '40px', paddingTop: '8px' }}><strong>Subject:</strong> {paper.subject?.name}</td>
                                    <td style={{ paddingRight: '40px', paddingTop: '8px' }}><strong>Subject Code:</strong> {paper.subject?.code || 'N/A'}</td>
                                    <td style={{ paddingTop: '8px' }}><strong>Max. Marks:</strong> {paper.totalMarks}</td>
                                </tr>
                                <tr>
                                    <td style={{ paddingRight: '40px', paddingTop: '8px' }}><strong>Branch:</strong> {institutionalDetails.branch}</td>
                                    <td colSpan="2" style={{ paddingTop: '8px' }}>
                                        <strong>Day & Date:</strong> {institutionalDetails.day}, {institutionalDetails.date} &nbsp;&nbsp; <strong>Time:</strong> {institutionalDetails.time}
                                    </td>
                                </tr>
                            </tbody>
                        </table>

                        <div style={{ borderTop: '2px solid #000', borderBottom: '2px solid #000', padding: '8px 0', marginBottom: '15px', textAlign: 'center', fontSize: '12px' }}>
                            <strong>Instructions to Candidate</strong>
                        </div>

                        <div style={{ fontSize: '12px', marginBottom: '20px', lineHeight: '1.6' }}>
                            <p style={{ margin: '0 0 6px 0' }}>1. All questions are compulsory.</p>
                            <p style={{ margin: '0 0 6px 0' }}>2. Neat diagrams must be drawn wherever necessary.</p>
                            <p style={{ margin: '0' }}>3. Figures to the right indicate full marks.</p>
                        </div>
                    </div>

                    {/* Questions Table */}
                    <div className="questions-table">
                        <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '11px' }}>
                            <thead>
                                <tr style={{ borderBottom: '1px solid #000' }}>
                                    <th style={{ border: '1px solid #000', padding: '8px', textAlign: 'center', fontWeight: 'bold', width: '5%' }}>Q. N.</th>
                                    <th style={{ border: '1px solid #000', padding: '8px', textAlign: 'center', fontWeight: 'bold', width: '5%' }}>CO No</th>
                                    <th style={{ border: '1px solid #000', padding: '8px', textAlign: 'left', fontWeight: 'bold' }}>Question</th>
                                    <th style={{ border: '1px solid #000', padding: '8px', textAlign: 'center', fontWeight: 'bold', width: '8%' }}>Max marks</th>
                                </tr>
                            </thead>
                            <tbody>
                                {paper.sections?.map((section, sectionIndex) => (
                                    section.questions?.map((question, qIndex) => (
                                        <tr key={question._id} style={{ borderBottom: '1px solid #ccc' }}>
                                            <td style={{ border: '1px solid #ccc', padding: '8px', textAlign: 'center', fontWeight: '600' }}>
                                                Q.{sectionIndex + 1} {String.fromCharCode(65 + qIndex)})
                                            </td>
                                            <td style={{ border: '1px solid #ccc', padding: '8px', textAlign: 'center' }}>
                                                {question.chapter?.chapterNumber || '-'}
                                            </td>
                                            <td style={{ border: '1px solid #ccc', padding: '8px', textAlign: 'left' }}>
                                                <div style={{ marginBottom: '4px' }}>
                                                    <strong>{question.questionText}</strong>
                                                </div>
                                                {question.diagram && (
                                                    <div style={{ marginTop: '8px', marginBottom: '8px', textAlign: 'center' }}>
                                                        <img 
                                                            src={`${import.meta.env.VITE_API_URL || 'http://localhost:5000'}${question.diagram}`}
                                                            alt="Question Diagram" 
                                                            style={{ maxWidth: '100%', maxHeight: '250px', border: '1px solid #ddd', padding: '4px', borderRadius: '4px' }}
                                                            onError={(e) => {
                                                                e.target.style.display = 'none';
                                                            }}
                                                        />
                                                    </div>
                                                )}
                                                {question.questionType === 'MCQ' && question.options && (
                                                    <div style={{ marginLeft: '12px', marginTop: '6px' }}>
                                                        {question.options.map((option, optIndex) => (
                                                            <div key={optIndex} style={{ marginBottom: '4px', fontSize: '10px' }}>
                                                                <strong>{String.fromCharCode(65 + optIndex)})</strong> {option}
                                                            </div>
                                                        ))}
                                                    </div>
                                                )}
                                            </td>
                                            <td style={{ border: '1px solid #ccc', padding: '8px', textAlign: 'center', fontWeight: '600' }}>
                                                {question.marks}
                                            </td>
                                        </tr>
                                    ))
                                ))}
                            </tbody>
                        </table>
                    </div>

                    {/* Footer */}
                    <div style={{ marginTop: '30px', paddingTop: '20px', borderTop: '2px solid #000', fontSize: '11px', textAlign: 'center', color: '#666' }}>
                        <p style={{ margin: '0' }}>This is an automatically generated question paper. Verify all details before final printing.</p>
                    </div>
                </div>
            </div>
            <Footer />
        </div>
    );
};

export default PaperPreview;
