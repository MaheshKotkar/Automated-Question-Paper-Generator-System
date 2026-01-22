import mongoose from 'mongoose';

const chapterSchema = new mongoose.Schema({
    name: {
        type: String,
        required: [true, 'Please provide a chapter name'],
        trim: true
    },
    chapterNumber: {
        type: Number,
        min: 1
    },
    subject: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Subject',
        required: [true, 'Please provide a subject']
    },
    description: {
        type: String,
        trim: true
    },
    createdAt: {
        type: Date,
        default: Date.now
    }
});

// Compound index to ensure unique chapter names within a subject
chapterSchema.index({ subject: 1, name: 1 }, { unique: true });

const Chapter = mongoose.model('Chapter', chapterSchema);

export default Chapter;
