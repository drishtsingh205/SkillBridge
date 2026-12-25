
import { useEffect, useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { Building2, MapPin, Globe, ArrowLeft } from 'lucide-react'
import './CompanyDetails.css'

function CompanyDetails() {
  const { id } = useParams()

  const [company, setCompany] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    const fetchCompany = async () => {
      try {
        const response = await fetch(
          `http://localhost:5000/api/companies/${id}`
        )

        const data = await response.json()

        if (!response.ok) {
          throw new Error(data.message || 'Failed to fetch company.')
        }

        setCompany(data.company)
      } catch (err) {
        setError(err.message)
      } finally {
        setLoading(false)
      }
    }

    fetchCompany()
  }, [id])

  if (loading) {
    return <p className="company-details-message">Loading company details...</p>
  }

  if (error) {
    return <p className="company-details-message error-message">{error}</p>
  }

  if (!company) {
    return <p className="company-details-message">Company not found.</p>
  }

  return (
    <div className="company-details-page">

      <Link to="/companies" className="company-back-btn">
        <ArrowLeft size={18} />
        Back to Companies
      </Link>

      <div className="company-details-card">

        <div className="company-details-header">

          <div className="company-details-logo">
            {company.logo ? (
              <img src={company.logo} alt={`${company.name} logo`} />
            ) : (
              <Building2 size={38} />
            )}
          </div>

          <div>
            <h1>{company.name}</h1>
            <p>{company.industry}</p>
          </div>

        </div>

        <section className="company-detail-section">
          <h2>About Company</h2>
          <p>{company.description}</p>
        </section>

        <section className="company-detail-section">
          <h2>Company Information</h2>

          <div className="company-info-item">
            <MapPin size={18} />
            <span>{company.headquarters || 'Not specified'}</span>
          </div>

          <div className="company-info-item">
            <Globe size={18} />
            {company.website ? (
              <a href={company.website} target="_blank" rel="noreferrer">
                Official Website
              </a>
            ) : (
              <span>Website not available</span>
            )}
          </div>
        </section>

        <section className="company-detail-section">
          <h2>Technologies Used</h2>

          <div className="company-tags">
            {company.technologies?.length > 0 ? (
              company.technologies.map((technology, index) => (
                <span key={index}>{technology}</span>
              ))
            ) : (
              <p>Not specified.</p>
            )}
          </div>
        </section>

        <section className="company-detail-section">
          <h2>Important Skills</h2>

          <div className="company-tags">
            {company.skills?.length > 0 ? (
              company.skills.map((skill, index) => (
                <span key={index}>{skill}</span>
              ))
            ) : (
              <p>Not specified.</p>
            )}
          </div>
        </section>

        <section className="company-detail-section">
          <h2>Eligibility Criteria</h2>
          <p>{company.eligibility || 'Not specified.'}</p>
        </section>

        <section className="company-detail-section">
          <h2>Hiring Process</h2>

          {company.hiringProcess?.length > 0 ? (
            <ol className="hiring-process-list">
              {company.hiringProcess.map((step, index) => (
                <li key={index}>{step}</li>
              ))}
            </ol>
          ) : (
            <p>Hiring process not specified.</p>
          )}
        </section>

      </div>
    </div>
  )
}

export default CompanyDetails
