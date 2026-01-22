import express from 'express';
import QuestionPaper from '../models/QuestionPaper.js';
import { protect } from '../middleware/auth.js';
import { selectQuestions, validatePattern } from '../utils/questionSelector.js';

const router = express.Router();

// Apply authentication to all routes
router.use(protect);

// @route   POST /api/question-papers/generate
// @desc    Generate new question paper
// @access  Private
router.post('/generate', async (req, res) => {
    try {
        const { title, subject, totalMarks, pattern } = req.body;

        if (!title || !subject || !totalMarks || !pattern || !pattern.sections) {
            return res.status(400).json({
                success: false,
                message: 'Please provide all required fields'
            });
        }

        // Validate pattern
        const validationErrors = validatePattern(pattern);
        if (validationErrors.length > 0) {
            return res.status(400).json({
                success: false,
                message: 'Pattern validation failed',
                errors: validationErrors
            });
        }

        // Validate total marks match
        const patternTotalMarks = pattern.sections.reduce((sum, section) => sum + section.marks, 0);
        if (patternTotalMarks !== totalMarks) {
            return res.status(400).json({
                success: false,
                message: `Total marks mismatch: Pattern sections sum to ${patternTotalMarks} but totalMarks is ${totalMarks}`
            });
        }

        // Select questions based on pattern
        let selectedQuestions;
        try {
            selectedQuestions = await selectQuestions(pattern, subject);
        } catch (error) {
            return res.status(400).json({
                success: false,
                message: error.message
            });
        }

        // Create question paper
        const questionPaper = await QuestionPaper.create({
            title,
            subject,
            totalMarks,
            pattern,
            selectedQuestions: selectedQuestions.map(q => q._id),
            generatedBy: req.user._id
        });

        await questionPaper.populate([
            { path: 'subject', select: 'name code' },
            {
                path: 'selectedQuestions',
                populate: [
                    { path: 'subject', select: 'name' },
                    { path: 'chapter', select: 'name' }
                ]
            },
            { path: 'generatedBy', select: 'name email' }
        ]);

        res.status(201).json({
            success: true,
            message: 'Question paper generated successfully',
            data: questionPaper
        });
    } catch (error) {
        console.error('Question paper generation error:', error);
        res.status(500).json({
            success: false,
            message: error.message || 'Server error'
        });
    }
});

// @route   GET /api/question-papers
// @desc    Get all generated question papers
// @access  Private
router.get('/', async (req, res) => {
    try {
        const { subject } = req.query;
        const filter = subject ? { subject } : {};

        const questionPapers = await QuestionPaper.find(filter)
            .populate('subject', 'name code')
            .populate('generatedBy', 'name email')
            .sort({ generatedAt: -1 })
            .select('-selectedQuestions'); // Exclude questions for list view

        res.status(200).json({
            success: true,
            count: questionPapers.length,
            data: questionPapers
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message || 'Server error'
        });
    }
});

// @route   GET /api/question-papers/:id
// @desc    Get single question paper with all questions
// @access  Private
router.get('/:id', async (req, res) => {
    try {
        const questionPaper = await QuestionPaper.findById(req.params.id)
            .populate('subject', 'name code')
            .populate({
                path: 'selectedQuestions',
                populate: [
                    { path: 'subject', select: 'name' },
                    { path: 'chapter', select: 'name chapterNumber' }
                ]
            })
            .populate('generatedBy', 'name email');

        if (!questionPaper) {
            return res.status(404).json({
                success: false,
                message: 'Question paper not found'
            });
        }

        // Organize questions by section
        const organizedPaper = {
            ...questionPaper.toObject(),
            sections: questionPaper.pattern.sections.map(section => {
                const sectionQuestions = questionPaper.selectedQuestions.filter(
                    q => q.questionType === section.questionType
                );

                return {
                    ...section,
                    questions: sectionQuestions
                };
            })
        };

        res.status(200).json({
            success: true,
            data: organizedPaper
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message || 'Server error'
        });
    }
});

// @route   DELETE /api/question-papers/:id
// @desc    Delete question paper
// @access  Private
router.delete('/:id', async (req, res) => {
    try {
        const questionPaper = await QuestionPaper.findById(req.params.id);

        if (!questionPaper) {
            return res.status(404).json({
                success: false,
                message: 'Question paper not found'
            });
        }

        await questionPaper.deleteOne();

        res.status(200).json({
            success: true,
            message: 'Question paper deleted successfully'
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message || 'Server error'
        });
    }
});

export default router;
