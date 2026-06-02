/**
 * Jobify API entry point.
 *
 * Express + session (for Passport OAuth handshake) + JWT for API routes.
 * CORS is limited to FRONTEND_URL when set.
 */

const express = require('express')
const cors = require('cors')
const session = require('express-session')
const passport = require('passport')
require('dotenv').config()

require('./src/config/passport')

const app = express()

const frontendOrigin = process.env.FRONTEND_URL || 'http://localhost:5173'

app.use(cors({
  origin: frontendOrigin,
  credentials: true
}))
app.use(express.json())
app.use(session({
  secret: process.env.JWT_SECRET || 'dev-session-secret',
  resave: false,
  saveUninitialized: false
}))
app.use(passport.initialize())

app.use('/api/auth', require('./src/routes/auth.routes'))
app.use('/api/jobs', require('./src/routes/job.routes'))
app.use('/api/tracker', require('./src/routes/tracker.routes'))
app.use('/api/admin', require('./src/routes/admin.routes'))
app.use('/api/resume', require('./src/routes/resume.routes'))

app.use(require('./src/middleware/error.middleware'))

require('./src/scheduler')

const PORT = process.env.PORT || 5000
app.listen(PORT, () => console.log(`Jobify server running on port ${PORT}`))
