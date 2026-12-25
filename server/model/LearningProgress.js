
const mongoose = require('mongoose')

const learningProgressSchema = new mongoose.Schema(
  {
    studentId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Student',
      required: true
    },

    jobId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Job',
      required: true
    },

    completedTopics: [
      {
        skill: {
          type: String,
          required: true
        },

        topic: {
          type: String,
          required: true
        }
      }
    ]
  },
  { timestamps: true }
)

// One progress document per student for each job
learningProgressSchema.index(
  { studentId: 1, jobId: 1 },
  { unique: true }
)

module.exports = mongoose.model(
  'LearningProgress',
  learningProgressSchema
)
