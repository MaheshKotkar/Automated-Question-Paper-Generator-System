import express from 'express';
import Chapter from '../models/Chapter.js';
import { protect } from '../middleware/auth.js';

const router = express.Router();

// Apply authentication to all routes
router.use(protect);

// @route   POST /api/chapters
// @desc    Create new chapter
// @access  Private
router.post('/', async (req, res) => {
    try {
        const { name, chapterNumber, subject, description } = req.body;

        if (!name || !subject) {
            return res.status(400).json({
                success: false,
                message: 'Please provide chapter name and subject'
            });
        }

        const chapter = await Chapter.create({
            name,
            chapterNumber,
            subject,
            description
        });

        await chapter.populate('subject', 'name code');

        res.status(201).json({
            success: true,
            message: 'Chapter created successfully',
            data: chapter
        });
    } catch (error) {
        if (error.code === 11000) {
            return res.status(400).json({
                success: false,
                message: 'Chapter with this name already exists in this subject'
            });
        }
        res.status(500).json({
            success: false,
            message: error.message || 'Server error'
        });
    }
});

// @route   GET /api/chapters
// @desc    Get all chapters (optionally filtered by subject)
// @access  Private
router.get('/', async (req, res) => {
    try {
        const { subject } = req.query;
        const filter = subject ? { subject } : {};

        const chapters = await Chapter.find(filter)
            .populate('subject', 'name code')
            .sort({ subject: 1, chapterNumber: 1 });

        res.status(200).json({
            success: true,
            count: chapters.length,
            data: chapters
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message || 'Server error'
        });
    }
});

// @route   GET /api/chapters/:id
// @desc    Get single chapter
// @access  Private
router.get('/:id', async (req, res) => {
    try {
        const chapter = await Chapter.findById(req.params.id)
            .populate('subject', 'name code');

        if (!chapter) {
            return res.status(404).json({
                success: false,
                message: 'Chapter not found'
            });
        }

        res.status(200).json({
            success: true,
            data: chapter
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message || 'Server error'
        });
    }
});

// @route   PUT /api/chapters/:id
// @desc    Update chapter
// @access  Private
router.put('/:id', async (req, res) => {
    try {
        const { name, chapterNumber, description } = req.body;

        const chapter = await Chapter.findById(req.params.id);

        if (!chapter) {
            return res.status(404).json({
                success: false,
                message: 'Chapter not found'
            });
        }

        chapter.name = name || chapter.name;
        chapter.chapterNumber = chapterNumber !== undefined ? chapterNumber : chapter.chapterNumber;
        chapter.description = description !== undefined ? description : chapter.description;

        await chapter.save();
        await chapter.populate('subject', 'name code');

        res.status(200).json({
            success: true,
            message: 'Chapter updated successfully',
            data: chapter
        });
    } catch (error) {
        if (error.code === 11000) {
            return res.status(400).json({
                success: false,
                message: 'Chapter with this name already exists in this subject'
            });
        }
        res.status(500).json({
            success: false,
            message: error.message || 'Server error'
        });
    }
});

// @route   DELETE /api/chapters/:id
// @desc    Delete chapter
// @access  Private
router.delete('/:id', async (req, res) => {
    try {
        const chapter = await Chapter.findById(req.params.id);

        if (!chapter) {
            return res.status(404).json({
                success: false,
                message: 'Chapter not found'
            });
        }

        await chapter.deleteOne();

        res.status(200).json({
            success: true,
            message: 'Chapter deleted successfully'
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message || 'Server error'
        });
    }
});

export default router;
