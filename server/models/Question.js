import mongoose from 'mongoose';

const questionSchema = new mongoose.Schema({
    questionText: {
        type: String,
        required: [true, 'Please provide question text'],
        trim: true
    },
    subject: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Subject',
        required: [true, 'Please provide a subject']
    },
    chapter: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Chapter',
        required: [true, 'Please provide a chapter']
    },
    difficulty: {
        type: String,
        required: [true, 'Please specify difficulty level'],
        enum: {
            values: ['Easy', 'Medium', 'Hard'],
            message: 'Difficulty must be Easy, Medium, or Hard'
        }
    },
    marks: {
        type: Number,
        required: [true, 'Please specify marks'],
        min: [1, 'Marks must be at least 1']
    },
    questionType: {
        type: String,
        required: [true, 'Please specify question type'],
        enum: {
            values: ['MCQ', 'Short', 'Long'],
            message: 'Question type must be MCQ, Short, or Long'
        }
    },
    options: {
        type: [String],
        validate: {
            validator: function (v) {
                // Options required only for MCQ
                if (this.questionType === 'MCQ') {
                    return v && v.length >= 2;
                }
                return true;
            },
            message: 'MCQ questions must have at least 2 options'
        }
    },
    correctAnswer: {
        type: String,
        trim: true
    },
    diagram: {
        type: String,
        trim: true
    },
    createdBy: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    createdAt: {
        type: Date,
        default: Date.now
    }
});

// Index for efficient filtering
questionSchema.index({ subject: 1, difficulty: 1, questionType: 1 });

const Question = mongoose.model('Question', questionSchema);

export default Question;
