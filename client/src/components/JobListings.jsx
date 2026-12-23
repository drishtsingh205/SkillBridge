
import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import './JobListings.css'

function JobListings() {
  const [jobs, setJobs] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    const fetchJobs = async () => {
      try {
        const response = await fetch(
          'http://localhost:5000/api/jobs'
        )

        const data = await response.json()

        if (!response.ok) {
          throw new Error(data.message || 'Failed to fetch jobs.')
        }

        setJobs(data.jobs)
      } catch (err) {
        setError(err.message)
      } finally {
        setLoading(false)
      }
    }

    fetchJobs()
  }, [])

  if (loading) {
    return <p className="jobs-message">Loading jobs...</p>
  }

  if (error) {
    return <p className="jobs-message error-message">{error}</p>
  }

  return (
    <div className="jobs-page">
      <div className="jobs-header">
        <h1>Explore Opportunities</h1>
        <p>Find internships and jobs that match your skills.</p>
      </div>

      {jobs.length === 0 ? (
        <p className="jobs-message">No jobs available right now.</p>
      ) : (
        <div className="jobs-grid">
          {jobs.map(job => (
            <div className="job-card" key={job._id}>
              <h2>{job.title}</h2>
              <h3>{job.company}</h3>

              <div className="job-details">
                <span>{job.location}</span>
                <span>{job.jobType}</span>
                <span>{job.workMode}</span>
              </div>

              <p>{job.description}</p>

              <div className="job-skills">
                {job.skills?.map((skill, index) => (
                  <span key={index}>{skill}</span>
                ))}
              </div>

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
          ))}
        </div>
      )}
    </div>
  )
}

export default JobListings
