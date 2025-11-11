const mongoose = require("mongoose");

const subscriptionSchema = new mongoose.Schema({
  type: {
    type: String,
    required: true,
    enum: ["Free", "Silver", "Gold", "Platinum"], // Limit the subscription types
  },
  quizzes: {
    type: Number,
    required: true,
    min: 0, // Minimum value validation
  },
  students: {
    type: Number,
    required: true,
    min: 0,
  },
  documents: {
    type: Number,
    required: true,
    min: 0,
  },
  events: {
    type: Number,
    required: true,
    min: 0,
  },
  exams: {
    type: Number,
    required: true,
    min: 0,
  },
  assignment: {
    type: Number,
    required: true,
    min: 0,
  }
});

module.exports = mongoose.model("Subscription", subscriptionSchema);
