const mongoose = require("mongoose");

const projectSchema = new mongoose.Schema({
    title: { type: String, required: true },
    description: { type: String, required: true },
    status: { type: String, default: "Pending" },
    
    // New fields for evaluation
    userId: { type: String, required: true },
    techStack: [{ type: String }],
    problemStatement: { type: String },
    additionalNotes: { type: String },
    zipFilePath: { type: String },
    
    // Evaluation results
    evaluation: {
        projectLevel: { type: String, enum: ['Beginner', 'Intermediate', 'Advanced', 'Professional'] },
        qualityScore: { type: Number, min: 0, max: 100 },
        suggestions: [String],
        improvementPercentage: { type: Number },
        strengths: [String],
        weaknesses: [String]
    },
    
    // Internet presence check
    internetPresence: {
        existsOnline: { type: Boolean, default: false },
        similarityPercentage: { type: Number, default: 0 },
        sources: [String]
    },
    
    // Generated questions
    questions: [{
        id: Number,
        question: String,
        difficulty: { type: String, enum: ['Easy', 'Medium', 'Hard'] },
        category: String
    }],
    
    createdAt: {
        type: Date,
        default: Date.now
    }
});

module.exports = mongoose.model("Project", projectSchema);
