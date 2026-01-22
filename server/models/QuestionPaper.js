import mongoose from 'mongoose';

const questionPaperSchema = new mongoose.Schema({
    title: {
        type: String,
        required: [true, 'Please provide a title'],
        trim: true
    },
    subject: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Subject',
        required: [true, 'Please provide a subject']
    },
    totalMarks: {
        type: Number,
        required: [true, 'Please specify total marks'],
        min: [1, 'Total marks must be at least 1']
    },
    pattern: {
        sections: [{
            name: {
                type: String,
                required: true,
                trim: true
            },
            marks: {
                type: Number,
                required: true,
                min: 1
            },
            questionType: {
                type: String,
                required: true,
                enum: ['MCQ', 'Short', 'Long']
            },
            difficulty: {
                type: String,
                required: true,
                enum: ['Easy', 'Medium', 'Hard']
            },
            numberOfQuestions: {
                type: Number,
                required: true,
                min: 1
            }
        }]
    },
    selectedQuestions: [{
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Question'
    }],
    generatedBy: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    generatedAt: {
        type: Date,
        default: Date.now
    }
});

const QuestionPaper = mongoose.model('QuestionPaper', questionPaperSchema);

export default QuestionPaper;
