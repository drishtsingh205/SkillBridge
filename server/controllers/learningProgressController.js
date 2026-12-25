
const Student = require('../model/student')
const Job = require('../model/Job')
const LearningProgress = require('../model/LearningProgress')

// Get learning progress for a particular job
const getLearningProgress = async (req, res) => {
  try {
    const student = await Student.findOne({
      userId: req.user.id
    })

    if (!student) {
      return res.status(404).json({
        message: 'Student profile not found.'
      })
    }

    const progress = await LearningProgress.findOne({
      studentId: student._id,
      jobId: req.params.jobId
    })

    res.status(200).json({
      completedTopics: progress
        ? progress.completedTopics
        : []
    })

  } catch (error) {
    res.status(500).json({
      message: 'Failed to fetch learning progress.',
      error: error.message
    })
  }
}

// Save learning progress for a particular job
const updateLearningProgress = async (req, res) => {
  try {
    const student = await Student.findOne({
      userId: req.user.id
    })

    if (!student) {
      return res.status(404).json({
        message: 'Student profile not found.'
      })
    }

    const job = await Job.findById(req.params.jobId)

    if (!job) {
      return res.status(404).json({
        message: 'Job not found.'
      })
    }

    const { completedTopics } = req.body

    if (!Array.isArray(completedTopics)) {
      return res.status(400).json({
        message: 'completedTopics must be an array.'
      })
    }

    const validTopics = completedTopics.filter(
      item =>
        typeof item.skill === 'string' &&
        typeof item.topic === 'string' &&
        item.skill.trim() &&
        item.topic.trim()
    ).map(item => ({
      skill: item.skill.trim(),
      topic: item.topic.trim()
    }))

    const progress = await LearningProgress.findOneAndUpdate(
      {
        studentId: student._id,
        jobId: job._id
      },
      {
        $set: {
          completedTopics: validTopics
        }
      },
      {
        new: true,
        upsert: true,
        runValidators: true
      }
    )

    res.status(200).json({
      message: 'Learning progress saved successfully!',
      completedTopics: progress.completedTopics
    })

  } catch (error) {
    res.status(500).json({
      message: 'Failed to save learning progress.',
      error: error.message
    })
  }
}

module.exports = {
  getLearningProgress,
  updateLearningProgress
}
