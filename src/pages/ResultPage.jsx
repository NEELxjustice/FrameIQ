import { useNavigate } from 'react-router-dom'
import { useEffect } from 'react'
import { ArrowLeft, Download, Share2 } from 'lucide-react'
import ImagePreview from '../components/ImagePreview'
import ScoreCard from '../components/ScoreCard'
import FeedbackPanel from '../components/FeedbackPanel'
import RecommendationCard from '../components/RecommendationCard'
import { mockAnalysisResult } from '../data/mockData'

export default function ResultPage({ uploadedImage, analysisResult }) {
  const navigate = useNavigate()
  const result = analysisResult || mockAnalysisResult

  // If no image was uploaded, show demo mode with mock data
  const imageUrl = uploadedImage
    ? URL.createObjectURL(uploadedImage)
    : 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?w=800&h=600&fit=crop'

  useEffect(() => {
    return () => {
      if (uploadedImage) {
        URL.revokeObjectURL(imageUrl)
      }
    }
  }, [uploadedImage, imageUrl])

  return (
    <div className="page-enter pt-24 pb-16 px-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
          <div className="flex items-center gap-4">
            <button
              onClick={() => navigate('/dashboard')}
              className="p-2.5 rounded-xl bg-bg-card border border-border hover:border-border-hover hover:bg-bg-card-hover transition-all"
              aria-label="Go back"
            >
              <ArrowLeft className="w-5 h-5 text-text-secondary" />
            </button>
            <div>
              <h1 className="text-2xl md:text-3xl font-bold">Analysis Results</h1>
              <p className="text-sm text-text-muted mt-0.5">
                {uploadedImage ? uploadedImage.name : 'Demo Analysis'}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-bg-card border border-border hover:border-border-hover hover:bg-bg-card-hover transition-all text-sm font-medium text-text-secondary">
              <Share2 className="w-4 h-4" />
              Share
            </button>
            <button className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-bg-card border border-border hover:border-border-hover hover:bg-bg-card-hover transition-all text-sm font-medium text-text-secondary">
              <Download className="w-4 h-4" />
              Export
            </button>
          </div>
        </div>

        {/* Split Layout */}
        <div className="grid lg:grid-cols-2 gap-8">
          {/* Left: Image */}
          <div className="space-y-6">
            <ImagePreview src={imageUrl} alt="Analyzed photo" />

            {/* Category Breakdown */}
            {result.categories && (
              <div className="rounded-2xl bg-bg-card border border-border p-6">
                <h3 className="text-sm font-semibold text-text-primary mb-5 uppercase tracking-wider">
                  Category Breakdown
                </h3>
                <div className="space-y-4">
                  {result.categories.map((cat) => (
                    <div key={cat.label}>
                      <div className="flex items-center justify-between mb-1.5">
                        <span className="text-sm text-text-secondary">{cat.label}</span>
                        <span className="text-sm font-bold text-text-primary">{cat.score}</span>
                      </div>
                      <div className="w-full h-2 rounded-full bg-bg-surface overflow-hidden">
                        <div
                          className="progress-bar h-full"
                          style={{ width: `${cat.score}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Right: Analysis Panel */}
          <div className="space-y-6">
            <ScoreCard score={result.score} label="Overall Score" />
            <FeedbackPanel feedback={result.feedback} />
            <RecommendationCard recommendations={result.recommendations} />
          </div>
        </div>
      </div>
    </div>
  )
}
