
import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import './JobListings.css'

function JobListings() {
  const [jobs, setJobs] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  // Search and filter states
  const [search, setSearch] = useState('')
  const [jobType, setJobType] = useState('')
  const [workMode, setWorkMode] = useState('')

  // Fetch all jobs
  useEffect(() => {
    const fetchJobs = async () => {
      try {
        const response = await fetch('http://localhost:5000/api/jobs')
        const data = await response.json()

        if (!response.ok) {
          throw new Error(data.message || 'Failed to fetch jobs.')
        }

        setJobs(data.jobs || [])
      } catch (err) {
        setError(err.message)
      } finally {
        setLoading(false)
      }
    }

    fetchJobs()
  }, [])

  // Filter jobs
  const filteredJobs = jobs.filter(job => {
    const searchMatch =
      job.title.toLowerCase().includes(search.toLowerCase()) ||
      job.company.toLowerCase().includes(search.toLowerCase())

    const jobTypeMatch =
      jobType === '' || job.jobType === jobType

    const workModeMatch =
      workMode === '' || job.workMode === workMode

    return searchMatch && jobTypeMatch && workModeMatch
  })

  // Clear filters
  const clearFilters = () => {
    setSearch('')
    setJobType('')
    setWorkMode('')
  }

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

      {/* Search and Filters */}
      <div className="jobs-filters">

        <input
          type="text"
          placeholder="Search by job title or company..."
          value={search}
          onChange={e => setSearch(e.target.value)}
          className="job-search"
        />

        <select
          value={jobType}
          onChange={e => setJobType(e.target.value)}
          className="job-filter"
        >
          <option value="">All Job Types</option>
          <option value="Internship">Internship</option>
          <option value="Full-time">Full-time</option>
          <option value="Part-time">Part-time</option>
        </select>

        <select
          value={workMode}
          onChange={e => setWorkMode(e.target.value)}
          className="job-filter"
        >
          <option value="">All Work Modes</option>
          <option value="Remote">Remote</option>
          <option value="On-site">On-site</option>
          <option value="Hybrid">Hybrid</option>
        </select>

        <button
          type="button"
          onClick={clearFilters}
          className="clear-filters-btn"
        >
          Clear Filters
        </button>

      </div>

      {/* Job Results */}
      {jobs.length === 0 ? (
        <p className="jobs-message">
          No jobs available right now.
        </p>
      ) : filteredJobs.length === 0 ? (
        <p className="jobs-message">
          No matching jobs found. Try changing your filters.
        </p>
      ) : (
        <>
          <p className="jobs-count">
            Showing {filteredJobs.length} of {jobs.length} jobs
          </p>

          <div className="jobs-grid">

            {filteredJobs.map(job => (
              <div className="job-card" key={job._id}>

                <h2>{job.title}</h2>
                <h3>{job.company}</h3>

                <div className="job-details">
                  <span>{job.location}</span>
                  <span>{job.jobType}</span>
                  <span>{job.workMode}</span>
                </div>

                <p>{job.description}</p>

                {/* Skills */}
                <div className="job-skills">
                  {job.skills?.map((skill, index) => (
                    <span key={index}>{skill}</span>
                  ))}
                </div>

                {/* View Details */}
                <Link
                  to={`/jobs/${job._id}`}
                  className="view-details-btn"
                >
                  View Details
                </Link>

                {/* Apply Now */}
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
        </>
      )}

    </div>
  )
}

export default JobListings

