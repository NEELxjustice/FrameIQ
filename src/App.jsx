import { Routes, Route } from 'react-router-dom'
import { useState } from 'react'
import Navbar from './components/Navbar'
import LandingPage from './pages/LandingPage'
import DashboardPage from './pages/DashboardPage'
import ResultPage from './pages/ResultPage'

function App() {
  const [uploadedImage, setUploadedImage] = useState(null)
  const [analysisResult, setAnalysisResult] = useState(null)
  const [isAnalyzing, setIsAnalyzing] = useState(false)

  const handleImageUpload = (file) => {
    setUploadedImage(file)
  }

  const handleAnalysisComplete = (result) => {
    setAnalysisResult(result)
    setIsAnalyzing(false)
  }

  return (
    <div className="min-h-screen bg-bg-primary noise-overlay">
      <Navbar />
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route
          path="/dashboard"
          element={
            <DashboardPage
              onImageUpload={handleImageUpload}
              uploadedImage={uploadedImage}
              isAnalyzing={isAnalyzing}
              setIsAnalyzing={setIsAnalyzing}
              onAnalysisComplete={handleAnalysisComplete}
            />
          }
        />
        <Route
          path="/result"
          element={
            <ResultPage
              uploadedImage={uploadedImage}
              analysisResult={analysisResult}
            />
          }
        />
      </Routes>
    </div>
  )
}

export default App
