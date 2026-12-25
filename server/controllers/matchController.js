
const Student = require('../model/student')
const Job = require('../model/Job')

const getLearningTopics = (skill) => {
  const roadmap = {
    html: ['HTML basics', 'Forms', 'Semantic elements'],
    css: ['Selectors', 'Flexbox', 'Responsive design'],
    javascript: ['Variables', 'Functions', 'DOM manipulation'],
    react: ['Components', 'Props and State', 'React Hooks'],
    nodejs: ['Node.js basics', 'Express.js', 'REST APIs'],
    mongodb: ['CRUD operations', 'Mongoose', 'Database relationships']
  }

  return roadmap[skill.trim().toLowerCase()] || [
    `${skill} fundamentals`,
    `${skill} practical concepts`,
    `Build a small ${skill} project`
  ]
}

// Compare student skills with job skills
const getJobMatches = async (req, res) => {
  try {
    // Find the logged-in student's profile
    const student = await Student.findOne({
      userId: req.user.id
    })

    if (!student) {
      return res.status(404).json({
        message: 'Student profile not found. Please create your profile first.'
      })
    }

    // Normalize student skills
    const studentSkills = new Set(
      student.skills.map(skill => skill.trim().toLowerCase())
    )

    // Fetch all available jobs
    const jobs = await Job.find()

    // Calculate match score for every job
    const matchedJobs = jobs.map(job => {
      const requiredSkills = job.skills || []

      const matchingSkills = requiredSkills.filter(skill =>
        studentSkills.has(skill.trim().toLowerCase())
      )

      const missingSkills = requiredSkills.filter(skill =>
        !studentSkills.has(skill.trim().toLowerCase())
      )

      const matchScore = requiredSkills.length > 0
        ? Math.round(
            (matchingSkills.length / requiredSkills.length) * 100
          )
        : 0

      const learningRoadmap = missingSkills.map(skill => ({
  skill,
  topics: getLearningTopics(skill)
}))

return {
  job,
  matchScore,
  matchingSkills,
  missingSkills,
  learningRoadmap
}
    })

    // Show highest matching jobs first
    matchedJobs.sort((a, b) => b.matchScore - a.matchScore)

    res.status(200).json({
      message: 'Job matches calculated successfully!',
      count: matchedJobs.length,
      matches: matchedJobs
    })

  } catch (error) {
    res.status(500).json({
      message: 'Failed to calculate job matches.',
      error: error.message
    })
  }
}

module.exports = {
  getJobMatches
}
