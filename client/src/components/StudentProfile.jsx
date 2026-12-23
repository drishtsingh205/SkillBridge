
import { useState, useEffect } from 'react'
import './StudentProfile.css'

function StudentProfile() {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    location: '',
    college: '',
    degree: '',
    branch: '',
    graduationYear: '',
    skills: '',
    projectName: '',
    projectDescription: '',
    githubLink: ''
  })

  const [profileExists, setProfileExists] = useState(false)
  const [fetching, setFetching] = useState(true)
  const [message, setMessage] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  // Fetch existing student profile
  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const token = localStorage.getItem('token')

        if (!token) {
          throw new Error('Please login to access your profile.')
        }

        const response = await fetch(
          'http://localhost:5000/api/students/me',
          {
            headers: {
              Authorization: `Bearer ${token}`
            }
          }
        )

        const data = await response.json()

        if (response.status === 404) {
          setProfileExists(false)
          return
        }

        if (!response.ok) {
          throw new Error(data.message || 'Failed to fetch profile.')
        }

        const student = data.student

        setFormData({
          fullName: student.fullName || '',
          email: student.email || '',
          location: student.location || '',
          college: student.college || '',
          degree: student.degree || '',
          branch: student.branch || '',
          graduationYear: student.graduationYear || '',
          skills: Array.isArray(student.skills)
            ? student.skills.join(', ')
            : '',
          projectName: student.projectName || '',
          projectDescription: student.projectDescription || '',
          githubLink: student.githubLink || ''
        })

        setProfileExists(true)
      } catch (err) {
        setError(err.message)
      } finally {
        setFetching(false)
      }
    }

    fetchProfile()
  }, [])

  // Handle input changes
  const handleChange = (e) => {
    const { name, value } = e.target

    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  // Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault()

    setLoading(true)
    setMessage('')
    setError('')

    try {
      const token = localStorage.getItem('token')

      if (!token) {
        throw new Error('Please login first.')
      }

      const skillsArray = formData.skills
        .split(',')
        .map(skill => skill.trim())
        .filter(Boolean)

      const profileData = {
        ...formData,
        skills: skillsArray,
        graduationYear: formData.graduationYear
          ? Number(formData.graduationYear)
          : null
      }

      const response = await fetch(
        profileExists
          ? 'http://localhost:5000/api/students/me'
          : 'http://localhost:5000/api/students',
        {
          method: profileExists ? 'PUT' : 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`
          },
          body: JSON.stringify(profileData)
        }
      )

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.message || 'Something went wrong.')
      }

      setProfileExists(true)

      setMessage(
        profileExists
          ? 'Your profile has been updated successfully!'
          : 'Your profile has been created successfully!'
      )

      console.log('Student Profile:', data.student)
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  if (fetching) {
    return (
      <div className="profile-page">
        <div className="profile-header">
          <h1>Loading Your Profile...</h1>
          <p>Please wait while we fetch your information.</p>
        </div>
      </div>
    )
  }

  return (
    <div className="profile-page">
      <div className="profile-header">
        <h1>Build Your Student Profile</h1>
        <p>
          Tell us about yourself so SkillBridge can
          help you discover the right opportunities.
        </p>
      </div>

      <form className="profile-form" onSubmit={handleSubmit}>
        <section className="form-section">
          <h2>Personal Information</h2>

          <div className="form-group">
            <label>Full Name</label>
            <input
              type="text"
              name="fullName"
              value={formData.fullName}
              onChange={handleChange}
              placeholder="Enter your full name"
              required
            />
          </div>

          <div className="form-group">
            <label>Email Address</label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Enter your email"
              required
            />
          </div>

          <div className="form-group">
            <label>Location</label>
            <input
              type="text"
              name="location"
              value={formData.location}
              onChange={handleChange}
              placeholder="Enter your city"
            />
          </div>
        </section>

        <section className="form-section">
          <h2>Education Details</h2>

          <div className="form-group">
            <label>College Name</label>
            <input
              type="text"
              name="college"
              value={formData.college}
              onChange={handleChange}
              placeholder="Enter college name"
            />
          </div>

          <div className="form-group">
            <label>Degree</label>
            <input
              type="text"
              name="degree"
              value={formData.degree}
              onChange={handleChange}
              placeholder="e.g. B.Tech"
            />
          </div>

          <div className="form-group">
            <label>Branch</label>
            <input
              type="text"
              name="branch"
              value={formData.branch}
              onChange={handleChange}
              placeholder="e.g. Computer Science"
            />
          </div>

          <div className="form-group">
            <label>Graduation Year</label>
            <input
              type="number"
              name="graduationYear"
              value={formData.graduationYear}
              onChange={handleChange}
              placeholder="e.g. 2027"
            />
          </div>
        </section>

        <section className="form-section">
          <h2>Technical Skills</h2>

          <div className="form-group">
            <label>Your Skills</label>
            <input
              type="text"
              name="skills"
              value={formData.skills}
              onChange={handleChange}
              placeholder="e.g. React, JavaScript, Node.js"
            />
          </div>
        </section>

        <section className="form-section">
          <h2>Projects</h2>

          <div className="form-group">
            <label>Project Name</label>
            <input
              type="text"
              name="projectName"
              value={formData.projectName}
              onChange={handleChange}
              placeholder="Enter project name"
            />
          </div>

          <div className="form-group">
            <label>Project Description</label>
            <textarea
              name="projectDescription"
              value={formData.projectDescription}
              onChange={handleChange}
              placeholder="Describe your project..."
            />
          </div>

          <div className="form-group">
            <label>GitHub Link</label>
            <input
              type="url"
              name="githubLink"
              value={formData.githubLink}
              onChange={handleChange}
              placeholder="Enter GitHub project URL"
            />
          </div>
        </section>

        <button
          type="submit"
          className="primary-btn"
          disabled={loading}
        >
          {loading
            ? 'Saving...'
            : profileExists
              ? 'Update Profile'
              : 'Save Profile'}
        </button>

        {message && (
          <p className="success-message">{message}</p>
        )}

        {error && (
          <p className="error-message">{error}</p>
        )}
      </form>
    </div>
  )
}

export default StudentProfile
