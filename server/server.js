
const express = require('express')
const cors = require('cors')
require('dotenv').config()

const connectDB = require('./config/db')
const authRoutes = require('./routes/authRoutes')
const studentRoutes = require('./routes/studentRoutes')
const jobRoutes = require('./routes/jobRoutes')
const matchRoutes = require('./routes/matchRoutes')
const learningProgressRoutes = require('./routes/learningProgressRoutes')
const companyRoutes = require('./routes/companyRoutes')

const app = express()

app.use(cors())
app.use(express.json())
app.use('/api/students', studentRoutes)
app.use('/api/auth', authRoutes)
app.use('/api/jobs', jobRoutes)
app.use('/api/matches', matchRoutes)
app.use('/api/learning-progress', learningProgressRoutes)
app.use('/api/companies', companyRoutes)

app.get('/', (req, res) => {
  res.send('SkillBridge Backend is running!')
})

const PORT = process.env.PORT || 5000

const startServer = async () => {
  await connectDB()

  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`)
  })
}

startServer()
