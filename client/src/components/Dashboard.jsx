import { Link, useNavigate } from 'react-router-dom'
import {
  UserRound,
  BriefcaseBusiness,
  Target,
  LogOut
} from 'lucide-react'
import './Dashboard.css'

function Dashboard() {
  const navigate = useNavigate()

  const user = JSON.parse(localStorage.getItem('user') || '{}')

  const handleLogout = () => {
    localStorage.removeItem('token')
    localStorage.removeItem('user')
    navigate('/login')
  }

  return (
    <div className="dashboard-container">

      <nav className="dashboard-navbar">
        <h2>Skill<span>Bridge</span></h2>

        <button onClick={handleLogout}>
          <LogOut size={18} /> Logout
        </button>
      </nav>

      <main className="dashboard-content">

        <div className="dashboard-welcome">
          <h1>Welcome, {user.name || 'Student'}!</h1>
          <p>
            Your career journey starts here. Let's work towards your goals.
          </p>
        </div>

        <h2 className="dashboard-heading">Your Dashboard</h2>

        <div className="dashboard-cards">

          <div className="dashboard-card">
            <UserRound size={30} />
            <h3>My Profile</h3>
            <p>Manage your education, skills and projects.</p>
            <Link to="/profile">View Profile</Link>
          </div>

          <div className="dashboard-card">
            <BriefcaseBusiness size={30} />
            <h3>Explore Opportunities</h3>
            <p>Discover internships and career opportunities.</p>
            <span>Coming Soon</span>
          </div>

          <div className="dashboard-card">
            <Target size={30} />
            <h3>Skill Analysis</h3>
            <p>Understand your skills and identify areas to improve.</p>
            <span>Coming Soon</span>
          </div>

        </div>

      </main>
    </div>
  )
}

export default Dashboard