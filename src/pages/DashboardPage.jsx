import { useState, useCallback } from 'react'
import { useNavigate } from 'react-router-dom'
import { Clock, TrendingUp, Image as ImageIcon, ArrowRight, Sparkles } from 'lucide-react'
import UploadBox from '../components/UploadBox'
import LoadingSpinner from '../components/LoadingSpinner'
import { mockAnalysisResult, mockRecentAnalyses } from '../data/mockData'

function getScoreColor(score) {
  if (score >= 85) return 'text-success'
  if (score >= 65) return 'text-accent-blue'
  if (score >= 40) return 'text-warning'
  return 'text-error'
}

function getScoreBg(score) {
  if (score >= 85) return 'bg-success/10'
  if (score >= 65) return 'bg-accent-blue/10'
  if (score >= 40) return 'bg-warning/10'
  return 'bg-error/10'
}

export default function DashboardPage({
  onImageUpload,
  uploadedImage,
  isAnalyzing,
  setIsAnalyzing,
  onAnalysisComplete,
}) {
  const navigate = useNavigate()
  const [preview, setPreview] = useState(null)
  const [selectedFile, setSelectedFile] = useState(null)

  const handleFileSelect = useCallback(
    (file) => {
      setSelectedFile(file)
      const reader = new FileReader()
      reader.onloadend = () => {
        setPreview(reader.result)
      }
      reader.readAsDataURL(file)
      onImageUpload(file)
    },
    [onImageUpload]
  )

  const handleClear = () => {
    setSelectedFile(null)
    setPreview(null)
  }

  const handleAnalyze = async () => {
    if (!selectedFile) return

    setIsAnalyzing(true)

    // Simulate API call — replace with actual POST /api/analyze
    // const formData = new FormData()
    // formData.append('image', selectedFile)
    // const response = await axios.post('/api/analyze', formData)

    setTimeout(() => {
      onAnalysisComplete(mockAnalysisResult)
      navigate('/result')
    }, 2500)
  }

  return (
    <div className="page-enter pt-24 pb-16 px-6">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="mb-10">
          <h1 className="text-3xl md:text-4xl font-bold mb-2">Dashboard</h1>
          <p className="text-text-secondary">Upload a photo and get instant AI-powered feedback</p>
        </div>

        {isAnalyzing ? (
          <div className="max-w-xl mx-auto">
            <div className="rounded-2xl bg-bg-card border border-border p-8">
              <LoadingSpinner />
            </div>
          </div>
        ) : (
          <div className="grid lg:grid-cols-5 gap-8">
            {/* Upload Section */}
            <div className="lg:col-span-3 space-y-5">
              <div className="flex items-center justify-between">
                <h2 className="text-lg font-semibold flex items-center gap-2">
                  <Sparkles className="w-5 h-5 text-accent-purple" />
                  New Analysis
                </h2>
              </div>

              <UploadBox
                onFileSelect={handleFileSelect}
                preview={preview}
                onClear={handleClear}
              />

              {/* Analyze Button */}
              {preview && (
                <button
                  onClick={handleAnalyze}
                  className="btn-gradient w-full py-4 rounded-xl text-base font-semibold flex items-center justify-center gap-3"
                >
                  <span>Analyze Image</span>
                  <ArrowRight className="w-5 h-5" />
                </button>
              )}
            </div>

            {/* Quick Stats Sidebar */}
            <div className="lg:col-span-2 space-y-5">
              {/* Stats Cards */}
              <div className="grid grid-cols-2 gap-4">
                <div className="p-5 rounded-2xl bg-bg-card border border-border">
                  <ImageIcon className="w-5 h-5 text-accent-purple mb-3" />
                  <p className="text-2xl font-bold">{mockRecentAnalyses.length}</p>
                  <p className="text-xs text-text-muted mt-0.5">Total Analyses</p>
                </div>
                <div className="p-5 rounded-2xl bg-bg-card border border-border">
                  <TrendingUp className="w-5 h-5 text-success mb-3" />
                  <p className="text-2xl font-bold">
                    {Math.round(
                      mockRecentAnalyses.reduce((acc, a) => acc + a.score, 0) /
                        mockRecentAnalyses.length
                    )}
                  </p>
                  <p className="text-xs text-text-muted mt-0.5">Avg Score</p>
                </div>
              </div>

              {/* Recent Analyses */}
              <div>
                <h2 className="text-lg font-semibold mb-4 flex items-center gap-2">
                  <Clock className="w-5 h-5 text-text-muted" />
                  Recent Analyses
                </h2>
                <div className="space-y-3">
                  {mockRecentAnalyses.map((analysis) => (
                    <div
                      key={analysis.id}
                      className="group flex items-center gap-4 p-3 rounded-xl bg-bg-card border border-border hover:border-border-hover hover:bg-bg-card-hover transition-all duration-300 cursor-pointer"
                    >
                      {/* Thumbnail */}
                      <div className="w-14 h-14 rounded-xl overflow-hidden flex-shrink-0 bg-bg-surface">
                        <img
                          src={analysis.thumbnail}
                          alt={analysis.filename}
                          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                        />
                      </div>

                      {/* Info */}
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-text-primary truncate">
                          {analysis.filename}
                        </p>
                        <p className="text-xs text-text-muted mt-0.5">{analysis.date}</p>
                      </div>

                      {/* Score */}
                      <div
                        className={`px-3 py-1.5 rounded-lg text-sm font-bold ${getScoreColor(
                          analysis.score
                        )} ${getScoreBg(analysis.score)}`}
                      >
                        {analysis.score}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
