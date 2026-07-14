import React, { useState } from 'react'
import axios from 'axios'
import ImageUpload from './components/ImageUpload'
import Results from './components/Results'
import './index.css'

function App() {
  const [analysis, setAnalysis] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const [uploadedImage, setUploadedImage] = useState(null)

  const handleImageUpload = async (file) => {
    setLoading(true)
    setError(null)
    
    try {
      const formData = new FormData()
      formData.append('image', file)

      // Store image preview
      const reader = new FileReader()
      reader.onloadend = () => {
        setUploadedImage(reader.result)
      }
      reader.readAsDataURL(file)

      const response = await axios.post(
        'http://localhost:5000/api/upload/analyze',
        formData,
        {
          headers: {
            'Content-Type': 'multipart/form-data'
          }
        }
      )

      if (response.data.success) {
        setAnalysis(response.data.disease)
      } else {
        setError('Failed to analyze image. Please try again.')
      }
    } catch (err) {
      console.error('Error:', err)
      setError(err.response?.data?.error || 'Error analyzing image. Make sure backend is running on http://localhost:5000')
    } finally {
      setLoading(false)
    }
  }

  const handleReset = () => {
    setAnalysis(null)
    setUploadedImage(null)
    setError(null)
  }

  return (
    <div className="container">
      <div className="app-header">
        <h1>🌱 Plant Disease Analyzer</h1>
        <p>Take a photo of your plant and get instant disease analysis</p>
      </div>

      {!analysis ? (
        <>
          <ImageUpload onImageUpload={handleImageUpload} loading={loading} />
          {error && <div className="error">{error}</div>}
        </>
      ) : (
        <>
          <Results disease={analysis} uploadedImage={uploadedImage} />
          <div style={{ marginTop: '20px', textAlign: 'center' }}>
            <button className="btn-secondary" onClick={handleReset}>
              Analyze Another Plant
            </button>
          </div>
        </>
      )}

      {loading && (
        <div className="loading">
          <div className="spinner"></div>
          <p>Analyzing your plant image...</p>
        </div>
      )}
    </div>
  )
}

export default App