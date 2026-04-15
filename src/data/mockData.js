// Mock analysis result used for demo purposes until the Express backend is connected
export const mockAnalysisResult = {
  score: 78,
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
      'Could benefit from more contrast in the midtones for added punch',
    ],
    summary:
      'This is a well-composed photograph with strong fundamentals. The use of natural light and color harmony demonstrates good artistic instincts. Focus on technical refinements like exposure control and horizon alignment to push this to the next level.',
  },
  recommendations: [
    {
      title: 'Mastering Exposure: The Complete Guide',
      description: 'Learn to control highlights and shadows like a pro',
      type: 'video',
      url: '#',
    },
    {
      title: 'Composition Rules Every Photographer Should Know',
      description: '15 techniques to transform your framing',
      type: 'article',
      url: '#',
    },
    {
      title: 'Color Grading for Photography',
      description: 'Professional color theory and editing workflows',
      type: 'video',
      url: '#',
    },
    {
      title: 'Post-Processing Essentials in Lightroom',
      description: 'From RAW to stunning final image',
      type: 'article',
      url: '#',
    },
  ],
  categories: [
    { label: 'Composition', score: 85 },
    { label: 'Lighting', score: 72 },
    { label: 'Color', score: 82 },
    { label: 'Sharpness', score: 68 },
    { label: 'Creativity', score: 80 },
  ],
}

// Mock recent analyses for the dashboard
export const mockRecentAnalyses = [
  {
    id: 1,
    filename: 'sunset_portrait.jpg',
    score: 85,
    date: '2 hours ago',
    thumbnail: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?w=300&h=200&fit=crop',
  },
  {
    id: 2,
    filename: 'urban_street.jpg',
    score: 72,
    date: '5 hours ago',
    thumbnail: 'https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?w=300&h=200&fit=crop',
  },
  {
    id: 3,
    filename: 'macro_flower.jpg',
    score: 91,
    date: '1 day ago',
    thumbnail: 'https://images.unsplash.com/photo-1490750967868-88aa4f44baee?w=300&h=200&fit=crop',
  },
  {
    id: 4,
    filename: 'wildlife_eagle.jpg',
    score: 67,
    date: '2 days ago',
    thumbnail: 'https://images.unsplash.com/photo-1444464666168-49d633b86797?w=300&h=200&fit=crop',
  },
]
