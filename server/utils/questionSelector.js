import Question from '../models/Question.js';

/**
 * Fisher-Yates shuffle algorithm for random array shuffling
 */
const shuffleArray = (array) => {
    const shuffled = [...array];
    for (let i = shuffled.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    return shuffled;
};

/**
 * Select questions based on section difficulty level and question type
 * Randomly selects questions matching the specified difficulty
 * @param {Object} pattern - Question paper pattern with sections
 * @param {String} subjectId - Subject ID
 * @returns {Array} - Selected questions
 */
export const selectQuestions = async (pattern, subjectId) => {
    const selectedQuestions = [];
    const usedQuestionIds = new Set();

    for (const section of pattern.sections) {
        const { difficulty, questionType, numberOfQuestions } = section;
        const count = Number(numberOfQuestions);

        // Query available questions matching difficulty, type, and subject
        const availableQuestions = await Question.find({
            subject: subjectId,
            difficulty,
            questionType,
            _id: { $nin: Array.from(usedQuestionIds) }
        });

        if (availableQuestions.length < count) {
            throw new Error(
                `Insufficient ${difficulty} ${questionType} questions in database. Need ${count}, but only ${availableQuestions.length} available`
            );
        }

        // Randomly shuffle and select required count
        const shuffled = shuffleArray(availableQuestions);
        const selected = shuffled.slice(0, count);

        // Add to result and mark as used
        selected.forEach(q => {
            selectedQuestions.push(q);
            usedQuestionIds.add(q._id.toString());
        });
    }

    return selectedQuestions;
};

/**
 * Validate if pattern structure is valid
 * @param {Object} pattern - Question paper pattern
 * @returns {Array} - Array of validation errors (empty if valid)
 */
export const validatePattern = (pattern) => {
    const errors = [];

    if (!pattern.sections || pattern.sections.length === 0) {
        errors.push('Pattern must have at least one section');
        return errors;
    }

    for (const section of pattern.sections) {
        if (!section.difficulty) {
            errors.push(`Section "${section.name}": Difficulty level is required`);
        }
        
        if (!section.numberOfQuestions || section.numberOfQuestions <= 0) {
            errors.push(`Section "${section.name}": Number of questions must be greater than 0`);
        }

        if (!section.marks || section.marks <= 0) {
            errors.push(`Section "${section.name}": Marks must be greater than 0`);
        }

        if (!section.questionType) {
            errors.push(`Section "${section.name}": Question type is required`);
        }
    }

    return errors;
};
