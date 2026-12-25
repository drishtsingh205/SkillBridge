
import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { Search, Building2, MapPin } from 'lucide-react'
import './CompanyExplorer.css'

function CompanyExplorer() {
  const [companies, setCompanies] = useState([])
  const [search, setSearch] = useState('')
  const [industry, setIndustry] = useState('All')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    const fetchCompanies = async () => {
      try {
        const response = await fetch(
          'http://localhost:5000/api/companies'
        )

        const data = await response.json()

        if (!response.ok) {
          throw new Error(data.message || 'Failed to fetch companies.')
        }

        setCompanies(data.companies || [])
      } catch (err) {
        setError(err.message)
      } finally {
        setLoading(false)
      }
    }

    fetchCompanies()
  }, [])

  const industries = [
    'All',
    ...new Set(companies.map(company => company.industry).filter(Boolean))
  ]

  const filteredCompanies = companies.filter(company => {
    const matchesSearch = company.name
      .toLowerCase()
      .includes(search.toLowerCase())

    const matchesIndustry =
      industry === 'All' || company.industry === industry

    return matchesSearch && matchesIndustry
  })

  if (loading) {
    return <p className="company-message">Loading companies...</p>
  }

  if (error) {
    return <p className="company-message error-message">{error}</p>
  }

  return (
    <div className="company-explorer">

      <div className="company-header">
        <h1>Explore Companies</h1>
        <p>
          Discover companies, explore their technologies,
          and prepare for opportunities.
        </p>
      </div>

      <div className="company-filters">

        <div className="company-search">
          <Search size={19} />
          <input
            type="text"
            placeholder="Search companies..."
            value={search}
            onChange={e => setSearch(e.target.value)}
          />
        </div>

        <select
          value={industry}
          onChange={e => setIndustry(e.target.value)}
        >
          {industries.map(item => (
            <option value={item} key={item}>
              {item === 'All' ? 'All Industries' : item}
            </option>
          ))}
        </select>

      </div>

      {filteredCompanies.length === 0 ? (
        <p className="company-message">
          No companies found.
        </p>
      ) : (
        <div className="company-grid">

          {filteredCompanies.map(company => (
            <div className="company-card" key={company._id}>

              <div className="company-card-icon">
                {company.logo ? (
                  <img src={company.logo} alt={`${company.name} logo`} />
                ) : (
                  <Building2 size={30} />
                )}
              </div>

              <h2>{company.name}</h2>

              <span className="company-industry">
                {company.industry || 'Industry not specified'}
              </span>

              <p className="company-description">
                {company.description}
              </p>

              <div className="company-location">
                <MapPin size={16} />
                <span>
                  {company.headquarters || 'Location not specified'}
                </span>
              </div>

              <Link
                to={`/companies/${company._id}`}
                className="company-view-btn"
              >
                View Details
              </Link>

            </div>
          ))}

        </div>
      )}

    </div>
  )
}

export default CompanyExplorer
