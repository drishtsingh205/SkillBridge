
import { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import './JobDetails.css'

function JobDetails() {
  const { id } = useParams()

  const [job, setJob] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    const fetchJob = async () => {
      try {
        const response = await fetch(
          `http://localhost:5000/api/jobs/${id}`
        )

        const data = await response.json()

        if (!response.ok) {
          throw new Error(data.message || 'Failed to fetch job details.')
        }

        setJob(data.job)
      } catch (err) {
        setError(err.message)
      } finally {
        setLoading(false)
      }
    }

    fetchJob()
  }, [id])

  if (loading) {
    return <p className="job-details-message">Loading job details...</p>
  }

  if (error) {
    return <p className="job-details-message error-message">{error}</p>
  }

  if (!job) {
    return <p className="job-details-message">Job not found.</p>
  }

  return (
    <div className="job-details-page">

      <div className="job-details-container">

        <Link to="/jobs" className="back-to-jobs">
          ← Back to Jobs
        </Link>

        <div className="job-details-header">
          <h1>{job.title}</h1>
          <h2>{job.company}</h2>

          <div className="job-details-tags">
            <span>{job.location}</span>
            <span>{job.jobType}</span>
            <span>{job.workMode}</span>
          </div>
        </div>

        <div className="job-details-section">
          <h3>Job Description</h3>
          <p>{job.description}</p>
        </div>

        <div className="job-details-section">
          <h3>Requirements</h3>

          {job.requirements?.length > 0 ? (
            <ul>
              {job.requirements.map((requirement, index) => (
                <li key={index}>{requirement}</li>
              ))}
            </ul>
          ) : (
            <p>No specific requirements listed.</p>
          )}
        </div>

        <div className="job-details-section">
          <h3>Required Skills</h3>

          <div className="job-skills">
            {job.skills?.length > 0 ? (
              job.skills.map((skill, index) => (
                <span key={index}>{skill}</span>
              ))
            ) : (
              <p>No skills listed.</p>
            )}
          </div>
        </div>

        {job.deadline && (
          <div className="job-details-section">
            <h3>Application Deadline</h3>
            <p>
              {new Date(job.deadline).toLocaleDateString()}
            </p>
          </div>
        )}

        {job.applicationLink && (
          <a
            href={job.applicationLink}
            target="_blank"
            rel="noopener noreferrer"
            className="apply-btn"
          >
            Apply Now
          </a>
        )}

      </div>

    </div>
  )
}

export default JobDetails
