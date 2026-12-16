import cookieParser from 'cookie-parser'
import cors from 'cors'
import express from 'express'

// The Express app is created here and started in index.js.
// Keeping them apart makes the app easy to import in tests later.
const app = express()

app.use(cors({ origin: process.env.CLIENT_URL, credentials: true }))
app.use(express.json())
app.use(cookieParser())

// Health check: lets you (and CI, and the deploy platform) see the API is up.
// It does not touch the database on purpose.
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok' })
})

export default app
