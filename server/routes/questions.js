import express from 'express';
import Question from '../models/Question.js';
import { protect } from '../middleware/auth.js';
import upload from '../middleware/upload.js';

const router = express.Router();

// Apply authentication to all routes
router.use(protect);

// @route   POST /api/questions
// @desc    Create new question
// @access  Private
router.post('/', upload.single('diagram'), async (req, res) => {
    try {
        let { questionText, subject, chapter, difficulty, marks, questionType, options, correctAnswer, diagram } = req.body;

        if (!questionText || !subject || !chapter || !difficulty || !marks || !questionType) {
            return res.status(400).json({
                success: false,
                message: 'Please provide all required fields'
            });
        }

        // Parse options if it's a string (sent as JSON)
        if (typeof options === 'string') {
            options = JSON.parse(options);
        }

        // Validate MCQ has options
        if (questionType === 'MCQ' && (!options || options.length < 2)) {
            return res.status(400).json({
                success: false,
                message: 'MCQ questions must have at least 2 options'
            });
        }

        // Handle diagram upload if present
        if (req.file) {
            // Save file path or URL depending on your storage solution
            diagram = `/uploads/${req.file.filename}`;
        }

        const question = await Question.create({
            questionText: questionText.trim(),
            subject,
            chapter,
            difficulty,
            marks: Number(marks),
            questionType,
            options: questionType === 'MCQ' ? options : undefined,
            correctAnswer: correctAnswer?.trim() || undefined,
            diagram: diagram || undefined,
            createdBy: req.user._id
        });

        await question.populate([
            { path: 'subject', select: 'name code' },
            { path: 'chapter', select: 'name chapterNumber' },
            { path: 'createdBy', select: 'name email' }
        ]);

        res.status(201).json({
            success: true,
            message: 'Question created successfully',
            data: question
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message || 'Server error'
        });
    }
});

// @route   GET /api/questions
// @desc    Get all questions with optional filters
// @access  Private
router.get('/', async (req, res) => {
    try {
        const { subject, chapter, difficulty, questionType, marks } = req.query;

        const filter = {};
        if (subject) filter.subject = subject;
        if (chapter) filter.chapter = chapter;
        if (difficulty) filter.difficulty = difficulty;
        if (questionType) filter.questionType = questionType;
        if (marks) filter.marks = Number(marks);

        const questions = await Question.find(filter)
            .populate('subject', 'name code')
            .populate('chapter', 'name chapterNumber')
            .populate('createdBy', 'name email')
            .sort({ createdAt: -1 });

        res.status(200).json({
            success: true,
            count: questions.length,
            data: questions
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message || 'Server error'
        });
    }
});

// @route   GET /api/questions/:id
// @desc    Get single question
// @access  Private
router.get('/:id', async (req, res) => {
    try {
        const question = await Question.findById(req.params.id)
            .populate('subject', 'name code')
            .populate('chapter', 'name chapterNumber')
            .populate('createdBy', 'name email');

        if (!question) {
            return res.status(404).json({
                success: false,
                message: 'Question not found'
            });
        }

        res.status(200).json({
            success: true,
            data: question
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message || 'Server error'
        });
    }
});

// @route   PUT /api/questions/:id
// @desc    Update question
// @access  Private
router.put('/:id', upload.single('diagram'), async (req, res) => {
    try {
        const question = await Question.findById(req.params.id);

        if (!question) {
            return res.status(404).json({
                success: false,
                message: 'Question not found'
            });
        }

        let { questionText, subject, chapter, difficulty, marks, questionType, options, correctAnswer, diagram } = req.body;

        // Parse options if it's a string (sent as JSON)
        if (typeof options === 'string') {
            options = JSON.parse(options);
        }

        // Validate MCQ has options if changing to MCQ
        const newType = questionType || question.questionType;
        if (newType === 'MCQ') {
            const newOptions = options || question.options;
            if (!newOptions || newOptions.length < 2) {
                return res.status(400).json({
                    success: false,
                    message: 'MCQ questions must have at least 2 options'
                });
            }
        }

        // Handle diagram upload if present
        if (req.file) {
            diagram = `/uploads/${req.file.filename}`;
        }

        question.questionText = questionText || question.questionText;
        question.subject = subject || question.subject;
        question.chapter = chapter || question.chapter;
        question.difficulty = difficulty || question.difficulty;
        question.marks = marks !== undefined ? Number(marks) : question.marks;
        question.questionType = questionType || question.questionType;
        question.options = questionType === 'MCQ' ? (options || question.options) : undefined;
        question.correctAnswer = correctAnswer !== undefined ? correctAnswer.trim() : question.correctAnswer;
        if (diagram) {
            question.diagram = diagram;
        }

        await question.save();
        await question.populate([
            { path: 'subject', select: 'name code' },
            { path: 'chapter', select: 'name chapterNumber' },
            { path: 'createdBy', select: 'name email' }
        ]);

        res.status(200).json({
            success: true,
            message: 'Question updated successfully',
            data: question
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message || 'Server error'
        });
    }
});

// @route   DELETE /api/questions/:id
// @desc    Delete question
// @access  Private
router.delete('/:id', async (req, res) => {
    try {
        const question = await Question.findById(req.params.id);

        if (!question) {
            return res.status(404).json({
                success: false,
                message: 'Question not found'
            });
        }

        await question.deleteOne();

        res.status(200).json({
            success: true,
            message: 'Question deleted successfully'
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message || 'Server error'
        });
    }
});

export default router;
