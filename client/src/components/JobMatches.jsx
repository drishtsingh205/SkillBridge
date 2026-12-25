
import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import './JobMatches.css'

function JobMatches() {
  const [matches, setMatches] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [progressData, setProgressData] = useState({})

  // Fetch job matches and saved learning progress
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

        const jobMatches = data.matches || []
        setMatches(jobMatches)

        // Fetch saved progress for every job
        const progressResults = await Promise.all(
          jobMatches.map(async (item) => {
            const progressResponse = await fetch(
              `http://localhost:5000/api/learning-progress/${item.job._id}`,
              {
                method: 'GET',
                headers: {
                  Authorization: `Bearer ${token}`
                }
              }
            )

            if (!progressResponse.ok) {
              throw new Error('Failed to fetch learning progress.')
            }

            const progress = await progressResponse.json()

            return [
              item.job._id,
              progress.completedTopics || []
            ]
          })
        )

        setProgressData(Object.fromEntries(progressResults))

      } catch (err) {
        setError(err.message)
      } finally {
        setLoading(false)
      }
    }

    fetchMatches()
  }, [])

  // Handle learning topic completion
  const handleTopicToggle = async (jobId, skill, topic) => {
    const currentTopics = progressData[jobId] || []

    const isCompleted = currentTopics.some(
      item => item.skill === skill && item.topic === topic
    )

    const updatedTopics = isCompleted
      ? currentTopics.filter(
          item => !(item.skill === skill && item.topic === topic)
        )
      : [...currentTopics, { skill, topic }]

    try {
      const token = localStorage.getItem('token')

      const response = await fetch(
        `http://localhost:5000/api/learning-progress/${jobId}`,
        {
          method: 'PUT',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`
          },
          body: JSON.stringify({
            completedTopics: updatedTopics
          })
        }
      )

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.message || 'Failed to save progress.')
      }

      setProgressData(prev => ({
        ...prev,
        [jobId]: data.completedTopics
      }))

    } catch (error) {
      alert(error.message)
    }
  }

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

          {matches.map((item) => {

            const jobId = item.job._id
            const completedTopics = progressData[jobId] || []

            const totalTopics = (item.learningRoadmap || [])
              .reduce(
                (total, roadmapItem) =>
                  total + roadmapItem.topics.length,
                0
              )

            const completedCount = completedTopics.length

            const progressPercentage = totalTopics > 0
              ? Math.round(
                  (completedCount / totalTopics) * 100
                )
              : 100

            return (
              <div className="match-card" key={jobId}>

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

                {/* Matching Skills */}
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

                {/* Skills to Improve */}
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

                {/* Personalized Learning Roadmap */}
                <div className="learning-roadmap">
                  <h4>Your Learning Roadmap</h4>

                  <div className="roadmap-progress-info">
                    <span>Learning Progress</span>
                    <strong>{progressPercentage}%</strong>
                  </div>

                  <div className="roadmap-progress-bar">
                    <div
                      className="roadmap-progress-fill"
                      style={{
                        width: `${progressPercentage}%`
                      }}
                    />
                  </div>

                  <p className="roadmap-count">
                    {completedCount} of {totalTopics} topics completed
                  </p>

                  {item.learningRoadmap?.length > 0 ? (
                    item.learningRoadmap.map((roadmapItem, index) => (
                      <div className="roadmap-item" key={index}>
                        <h5>
                          {index + 1}. Learn {roadmapItem.skill}
                        </h5>

                        <div className="roadmap-topics">
                          {roadmapItem.topics.map((topic, topicIndex) => {

                            const isCompleted = completedTopics.some(
                              completed =>
                                completed.skill === roadmapItem.skill &&
                                completed.topic === topic
                            )

                            return (
                              <label
                                className="roadmap-topic"
                                key={topicIndex}
                              >
                                <input
                                  type="checkbox"
                                  checked={isCompleted}
                                  onChange={() =>
                                    handleTopicToggle(
                                      jobId,
                                      roadmapItem.skill,
                                      topic
                                    )
                                  }
                                />

                                <span className={
                                  isCompleted ? 'topic-completed' : ''
                                }>
                                  {topic}
                                </span>
                              </label>
                            )
                          })}
                        </div>
                      </div>
                    ))
                  ) : (
                    <p>No additional skills to learn for this job!</p>
                  )}
                </div>

                <Link
                  to={`/jobs/${jobId}`}
                  state={{ from: '/matches' }}
                  className="match-details-btn"
                >
                  View Job Details
                </Link>

              </div>
            )
          })}

        </div>
      )}

    </div>
  )
}

export default JobMatches


