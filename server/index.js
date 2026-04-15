import express from 'express'
import cors from 'cors'
import multer from 'multer'
import { fileURLToPath } from 'url'
import { dirname, join } from 'path'

const __filename = fileURLToPath(import.meta.url)
const __dirname = dirname(__filename)

const app = express()
const PORT = process.env.PORT || 3001

// Middleware
app.use(cors())
app.use(express.json())

// Multer setup for image uploads
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, join(__dirname, 'uploads'))
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1e9)
    cb(null, uniqueSuffix + '-' + file.originalname)
  },
})

const upload = multer({
  storage,
  limits: { fileSize: 10 * 1024 * 1024 }, // 10MB limit
  fileFilter: (req, file, cb) => {
    if (file.mimetype.startsWith('image/')) {
      cb(null, true)
    } else {
      cb(new Error('Only image files are allowed'), false)
    }
  },
})

// POST /api/analyze — accepts an image and returns analysis
app.post('/api/analyze', upload.single('image'), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ error: 'No image file provided' })
    }

    // TODO: Replace with actual AI analysis (e.g., OpenAI Vision, Google Cloud Vision)
    // For now, return mock analysis data
    const mockResult = {
      score: Math.floor(Math.random() * 30) + 65,
      feedback: {
        strengths: [
          'Strong compositional balance with effective use of the rule of thirds',
          'Excellent color harmony — warm tones create a cohesive mood',
          'Good depth of field separating subject from background',
          'Natural lighting is well-utilized with soft, flattering shadows',
        ],
        weaknesses: [
          'Slight overexposure in highlight areas, losing detail in the sky',
          'Horizon line is tilted approximately 2° — consider straightening',
          'Background contains distracting elements near the right edge',
        ],
        summary:
          'This is a well-composed photograph with strong fundamentals. Focus on technical refinements like exposure control and horizon alignment to push this to the next level.',
      },
      recommendations: [
        {
          title: 'Mastering Exposure: The Complete Guide',
          description: 'Learn to control highlights and shadows like a pro',
          type: 'video',
          url: 'https://example.com',
        },
        {
          title: 'Composition Rules Every Photographer Should Know',
          description: '15 techniques to transform your framing',
          type: 'article',
          url: 'https://example.com',
        },
      ],
      categories: [
        { label: 'Composition', score: Math.floor(Math.random() * 20) + 70 },
        { label: 'Lighting', score: Math.floor(Math.random() * 20) + 65 },
        { label: 'Color', score: Math.floor(Math.random() * 20) + 70 },
        { label: 'Sharpness', score: Math.floor(Math.random() * 20) + 60 },
        { label: 'Creativity', score: Math.floor(Math.random() * 20) + 70 },
      ],
    }

    // Simulate processing delay
    await new Promise((resolve) => setTimeout(resolve, 1500))

    res.json(mockResult)
  } catch (error) {
    console.error('Analysis error:', error)
    res.status(500).json({ error: 'Failed to analyze image' })
  }
})

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() })
})

app.listen(PORT, () => {
  console.log(`🚀 FrameIQ API server running on http://localhost:${PORT}`)
})
