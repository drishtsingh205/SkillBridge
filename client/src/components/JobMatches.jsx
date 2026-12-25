
import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import './JobMatches.css'

function JobMatches() {
  const [matches, setMatches] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  // Fetch personalized job matches
  useEffect(() => {
    const fetchMatches = async () => {
      try {
        const token = localStorage.getItem('token')

        const response = await fetch(
          'http://localhost:5000/api/matches',
          {
            method: 'GET',
            headers: {
              Authorization: `Bearer ${token}`
            }
          }
        )

        const data = await response.json()

        if (!response.ok) {
          throw new Error(
            data.message || 'Failed to fetch job matches.'
          )
        }

        setMatches(data.matches || [])
      } catch (err) {
        setError(err.message)
      } finally {
        setLoading(false)
      }
    }

    fetchMatches()
  }, [])

  if (loading) {
    return (
      <p className="matches-message">
        Calculating your job matches...
      </p>
    )
  }

  if (error) {
    return (
      <p className="matches-message error-message">
        {error}
      </p>
    )
  }

  return (
    <div className="matches-page">

      <div className="matches-header">
        <h1>Your Job Matches</h1>
        <p>
          Discover opportunities based on the skills in your profile.
        </p>
      </div>

      {matches.length === 0 ? (
        <p className="matches-message">
          No job opportunities available right now.
        </p>
      ) : (
        <div className="matches-grid">

          {matches.map((item) => (
            <div className="match-card" key={item.job._id}>

              <div className="match-card-header">
                <div>
                  <h2>{item.job.title}</h2>
                  <h3>{item.job.company}</h3>
                </div>

                <div className="match-percentage">
                  <strong>{item.matchScore}%</strong>
                  <span>Match</span>
                </div>
              </div>

              <div className="match-progress">
                <div
                  className="match-progress-fill"
                  style={{ width: `${item.matchScore}%` }}
                />
              </div>

              <div className="match-job-info">
                <span>{item.job.location}</span>
                <span>{item.job.jobType}</span>
                <span>{item.job.workMode}</span>
              </div>

              <div className="match-skills-section">
                <h4>Matching Skills</h4>

                {item.matchingSkills.length > 0 ? (
                  <div className="match-skills">
                    {item.matchingSkills.map((skill, index) => (
                      <span className="matched-skill" key={index}>
                        {skill}
                      </span>
                    ))}
                  </div>
                ) : (
                  <p>No matching skills yet.</p>
                )}
              </div>

              <div className="match-skills-section">
                <h4>Skills to Improve</h4>

                {item.missingSkills.length > 0 ? (
                  <div className="match-skills">
                    {item.missingSkills.map((skill, index) => (
                      <span className="missing-skill" key={index}>
                        {skill}
                      </span>
                    ))}
                  </div>
                ) : (
                  <p>You have all the listed required skills!</p>
                )}
              </div>

              <Link
                to={`/jobs/${item.job._id}`}
                className="match-details-btn"
              >
                View Job Details
              </Link>

            </div>
          ))}

        </div>
      )}

    </div>
  )
}

export default JobMatches
