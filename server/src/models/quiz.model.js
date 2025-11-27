const mongoose = require("mongoose");

const QuestionSchema = new mongoose.Schema({
  question: { type: String, required: true },
  options: [{ type: String }],
  correctIndex: { type: Number, required: true }
});

const QuizSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    course: { type: String },
    dueDate: { type: Date },
    totalMarks: { type: Number, default: 0 },
    semester: { type: String, required: true },
    questions: [QuestionSchema],
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("Quiz", QuizSchema);
