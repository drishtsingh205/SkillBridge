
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

    const skillsArray = Array.isArray(skills)
      ? skills
      : (skills || '').split(',').map(skill => skill.trim()).filter(Boolean)

    const newStudent = new Student({
      userId: req.user.id,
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

// Get logged-in user's student profile
const getStudentById = async (req, res) => {
  try {
    const student = await Student.findOne({
      _id: req.params.id,
      userId: req.user.id
    })

    if (!student) {
      return res.status(404).json({
        message: 'Student not found'
      })
    }

    res.status(200).json({
      message: 'Student profile fetched successfully!',
      student
    })

  } catch (error) {
    res.status(500).json({
      message: 'Failed to fetch student profile.',
      error: error.message
    })
  }
}

// Update logged-in user's profile
const updateStudent = async (req, res) => {
  try {
    const {
      userId,
      _id,
      ...updateData
    } = req.body

    const updatedStudent = await Student.findOneAndUpdate(
      {
        _id: req.params.id,
        userId: req.user.id
      },
      updateData,
      {
        new: true,
        runValidators: true
      }
    )

    if (!updatedStudent) {
      return res.status(404).json({
        message: 'Student not found'
      })
    }

    res.status(200).json({
      message: 'Student profile updated successfully!',
      student: updatedStudent
    })

  } catch (error) {
    res.status(500).json({
      message: 'Failed to update student profile.',
      error: error.message
    })
  }
}
// Get logged-in user's profile without needing student ID
const getMyProfile = async (req, res) => {
  try {
    const student = await Student.findOne({
      userId: req.user.id
    })

    if (!student) {
      return res.status(404).json({
        message: 'Student profile not found.'
      })
    }

    res.status(200).json({
      message: 'Student profile fetched successfully!',
      student
    })

  } catch (error) {
    res.status(500).json({
      message: 'Failed to fetch student profile.',
      error: error.message
    })
  }
}

// Update logged-in user's profile without needing student ID
const updateMyProfile = async (req, res) => {
  try {
    const {
      userId,
      _id,
      ...updateData
    } = req.body

    if (updateData.skills && !Array.isArray(updateData.skills)) {
      updateData.skills = updateData.skills
        .split(',')
        .map(skill => skill.trim())
        .filter(Boolean)
    }

    const updatedStudent = await Student.findOneAndUpdate(
      { userId: req.user.id },
      updateData,
      {
        new: true,
        runValidators: true
      }
    )

    if (!updatedStudent) {
      return res.status(404).json({
        message: 'Student profile not found.'
      })
    }

    res.status(200).json({
      message: 'Student profile updated successfully!',
      student: updatedStudent
    })

  } catch (error) {
    res.status(500).json({
      message: 'Failed to update student profile.',
      error: error.message
    })
  }
}

// Delete logged-in user's profile
const deleteStudent = async (req, res) => {
  try {
    const deletedStudent = await Student.findOneAndDelete({
      _id: req.params.id,
      userId: req.user.id
    })

    if (!deletedStudent) {
      return res.status(404).json({
        message: 'Student not found'
      })
    }

    res.status(200).json({
      message: 'Student profile deleted successfully!',
      student: deletedStudent
    })

  } catch (error) {
    res.status(500).json({
      message: 'Failed to delete student profile.',
      error: error.message
    })
  }
}

module.exports = {
  createStudent,
  getStudentById,
  updateStudent,
  deleteStudent,
   getMyProfile,
  updateMyProfile
}

