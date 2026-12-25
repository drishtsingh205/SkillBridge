
import {
  Brain,
  BriefcaseBusiness,
  GraduationCap,
  Target,
  ChartNoAxesCombined,
  Route
} from 'lucide-react'
import JobDetails from './components/JobDetails'
import Dashboard from './components/Dashboard'
import Signup from './components/Signup'
import ProtectedRoute from './components/ProtectedRoute'
import JobListings from './components/JobListings'
import JobMatches from './components/JobMatches'
import CompanyExplorer from './components/CompanyExplorer'
import CompanyDetails from './components/CompanyDetails'

import { Routes, Route as RouterRoute, Link } from 'react-router-dom'
import StudentProfile from './components/StudentProfile'
import Login from './components/Login'
import './App.css'

function Home() {
  return (
    <div className="app">

      {/* Navbar */}
      <nav className="navbar">
        <div className="logo">
          Skill<span>Bridge</span>
        </div>

        <div className="nav-links">
          <a href="#home">Home</a>
          <a href="#features">Features</a>
          <a href="#dashboard">Dashboard</a>
        </div>

        <div className="nav-buttons">
          <Link to="/login">
      <button className="login-btn">Login</button>
    </Link>
         <Link to="/signup">
  <button className="signup-btn">Sign Up</button>
</Link>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="hero-section" id="home">

        <div className="hero-content">
          <p className="tagline">
            YOUR CAREER JOURNEY STARTS HERE
          </p>

          <h1>
            Bridge the Gap Between
            <span> Skills and Opportunities.</span>
          </h1>

          <p className="hero-description">
            Discover your strengths, identify skill gaps,
            prepare for interviews, and move closer to
            your dream internship or job.
          </p>

          <div className="hero-buttons">
            <Link to="/profile">
              <button className="primary-btn">
                Get Started
              </button>
            </Link>

            <a href="#features">
              <button className="secondary-btn">
                Explore Features
              </button>
            </a>
          </div>
        </div>

        {/* Career Dashboard */}
        <div className="hero-card" id="dashboard">
          <h3>Your Career Dashboard</h3>
          <p>Track your preparation journey</p>

          {/* Skill Progress */}
          <div className="dashboard-section">
            <div className="dashboard-heading">
              <ChartNoAxesCombined size={20} />
              <h4>Skill Progress</h4>
            </div>

            {[
              { name: 'JavaScript', progress: 80 },
              { name: 'React', progress: 65 },
              { name: 'Node.js', progress: 45 }
            ].map((skill) => (
              <div className="skill-progress" key={skill.name}>
                <div className="progress-info">
                  <span>{skill.name}</span>
                  <strong>{skill.progress}%</strong>
                </div>

                <div className="progress-bar">
                  <div style={{ width: `${skill.progress}%` }} />
                </div>
              </div>
            ))}
          </div>

          {/* Job Match */}
          <div className="dashboard-section">
            <div className="dashboard-heading">
              <Target size={20} />
              <h4>Job Match Score</h4>
            </div>

            <div className="match-score">
              <strong>85%</strong>
              <span>Profile match with Frontend Developer</span>
            </div>
          </div>

          {/* Preparation Roadmap */}
          <div className="dashboard-section roadmap">
            <div className="dashboard-heading">
              <Route size={20} />
              <h4>Preparation Roadmap</h4>
            </div>

            <div className="roadmap-item">
              <span className="roadmap-dot completed"></span>
              <p>Complete JavaScript fundamentals</p>
            </div>

            <div className="roadmap-item">
              <span className="roadmap-dot"></span>
              <p>Practice React projects</p>
            </div>

            <div className="roadmap-item">
              <span className="roadmap-dot"></span>
              <p>Prepare for technical interviews</p>
            </div>
          </div>
        </div>

      </section>

      {/* Features */}
      <section className="features-section" id="features">
        <h2>Everything You Need to Prepare</h2>

        <div className="features-container">

          <div className="feature-card">
            <div className="feature-icon">
              <Brain size={32} />
            </div>
            <h3>Skill Analysis</h3>
            <p>
              Understand your strengths and identify
              areas where you need improvement.
            </p>
          </div>

          <div className="feature-card">
            <div className="feature-icon">
              <BriefcaseBusiness size={32} />
            </div>
            <h3>Job Matching</h3>
            <p>
              Discover opportunities that match
              your skills and career goals.
            </p>
          </div>

          <div className="feature-card">
            <div className="feature-icon">
              <GraduationCap size={32} />
            </div>
            <h3>Interview Preparation</h3>
            <p>
              Prepare for company interviews with
              structured practice resources.
            </p>
          </div>

        </div>
      </section>

      {/* Footer */}
      <footer>
        <p>
          © 2026 SkillBridge. Build your future with confidence.
        </p>
      </footer>

    </div>
  )
}

function App() {
  return (
    <Routes>
      <RouterRoute path="/" element={<Home />} />
      <RouterRoute path="/login" element={<Login />} />
      <RouterRoute path="/signup" element={<Signup />} />

      <RouterRoute element={<ProtectedRoute />}>
        <RouterRoute path="/profile" element={<StudentProfile />} />
        <RouterRoute path="/dashboard" element={<Dashboard />} />
        <RouterRoute path="/jobs/:id" element={<JobDetails />} />
        <RouterRoute path="/jobs" element={<JobListings />} />
        <RouterRoute path="/matches" element={<JobMatches />} />
        <RouterRoute path="/companies" element={<CompanyExplorer />} />
        <RouterRoute path="/companies/:id" element={<CompanyDetails />}/>
      </RouterRoute>
    </Routes>
  )
}

export default App

