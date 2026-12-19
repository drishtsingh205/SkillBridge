
import { useState } from 'react'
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

  const [message, setMessage] = useState('')
  const [loading, setLoading] = useState(false)
     const [error, setError] = useState('')

  // Handle input changes
  const handleChange = (e) => {
    const { name, value } = e.target

    setFormData({
      ...formData,
      [name]: value
    })
  }

  // Handle form submission
  
const handleSubmit = async (e) => {
  e.preventDefault()

  setLoading(true)
  setMessage('')
  setError('')

  try {
    const response = await fetch(
      'http://localhost:5000/api/students',
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(formData)
      }
    )

    const data = await response.json()

    if (!response.ok) {
      throw new Error(data.message || 'Something went wrong')
    }

    setMessage('Your profile has been saved successfully!')

    console.log('Saved Student:', data.student)

  } catch (err) {
    setError(err.message)
  } finally {
    setLoading(false)
  }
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
  {loading ? 'Saving...' : 'Save Profile'}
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
