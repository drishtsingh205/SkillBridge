
const Student = require('../model/student')

// Create a new student profile
const createStudent = async (req, res) => {
  try {
    const {
      fullName,
      email,
      location,
      college,
      degree,
      branch,
      graduationYear,
      skills,
      projectName,
      projectDescription,
      githubLink
    } = req.body

    // Convert comma-separated skills into an array
    const skillsArray = Array.isArray(skills)
      ? skills
      : (skills || '').split(',').map(skill => skill.trim()).filter(Boolean)

    const newStudent = new Student({
      fullName,
      email,
      location,
      college,
      degree,
      branch,
      graduationYear: graduationYear || null,
      skills: skillsArray,
      projectName,
      projectDescription,
      githubLink
    })

    const savedStudent = await newStudent.save()

    res.status(201).json({
      message: 'Student profile created successfully!',
      student: savedStudent
    })

  } catch (error) {
    if (error.code === 11000) {
      return res.status(409).json({
        message: 'A student with this email already exists.'
      })
    }

    res.status(500).json({
      message: 'Failed to create student profile.',
      error: error.message
    })
  }
}

module.exports = { createStudent }
