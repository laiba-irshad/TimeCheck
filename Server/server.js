
const express = require('express')
const cors = require('cors')
const dotenv = require('dotenv')

dotenv.config()

const connectDB = require('./config/db')

const authRoutes = require('./routes/auth.routes')
const projectRoutes = require('./routes/project.routes')
const timeTestRoutes = require('./routes/timeTest.routes')
const eventTestRoutes = require('./routes/eventTest.routes')
const executionRoutes = require('./routes/execution.routes')
const reportRoutes = require('./routes/report.routes')

const errorMiddleware = require('./middlewares/error.middleware')

const app = express()

app.use(cors({
  origin: 'http://localhost:5173',
}))

app.use(express.json())

app.get('/', (req, res) => {
  res.status(200).json({
    success: true,
    message: 'TimeCheck API is running!',
  })
})

// API Routes
app.use('/api/auth', authRoutes)
app.use('/api/projects', projectRoutes)
app.use('/api/time-tests', timeTestRoutes)
app.use('/api/event-tests', eventTestRoutes)
app.use('/api/executions', executionRoutes)
app.use('/api/reports', reportRoutes)

// Error Handler
app.use(errorMiddleware)

const PORT = process.env.PORT || 5000

const startServer = async () => {
  try {
    await connectDB()

    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`)
    })
  } catch (error) {
    console.error('Server startup failed:', error.message)
    process.exit(1)
  }
}

startServer()
