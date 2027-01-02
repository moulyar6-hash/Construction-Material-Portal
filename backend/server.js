import express from 'express'
import cors from 'cors'
import dotenv from 'dotenv'
import connectDB from './config/db.js'
import authRoutes from './routes/authRoutes.js'
import materialRoutes from './routes/materialRoutes.js'
import inquiryRoutes from './routes/inquiryRoutes.js'
import reviewRoutes from './routes/reviewRoutes.js'
import adminRoutes from './routes/adminRoutes.js'
import path from 'path'

dotenv.config()

const app = express()

app.use(cors({
    origin: [
        'http://localhost:5173',
        'http://localhost:5174',
        'https://construction-material-portal-three.vercel.app'
    ],
    credentials: true
}));

app.use(express.json())
app.use('/uploads', express.static(path.join(process.cwd(), 'uploads')))
app.use('/api/auth', authRoutes)
app.use('/api/materials', materialRoutes)
app.use('/api/inquiries', inquiryRoutes)
app.use('/api/reviews', reviewRoutes)
app.use('/api/admin', adminRoutes)
app.get('/', (req, res) => {
  res.json({
    message: 'BuildWise API is running successfully!',
    status: 'success'
  })
})

const PORT = process.env.PORT || 5000

const startServer = async () => {
  await connectDB()

  app.listen(PORT, () => {
    console.log(`BuildWise server running on port ${PORT}`)
  })
}

startServer()