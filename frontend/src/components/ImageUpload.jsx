import React, { useRef } from 'react'

function ImageUpload({ onImageUpload, loading }) {
  const fileInputRef = useRef(null)
  const [isDragOver, setIsDragOver] = React.useState(false)

  const handleFileSelect = (file) => {
    if (file && file.type.startsWith('image/')) {
      onImageUpload(file)
    } else {
      alert('Please select a valid image file')
    }
  }

  const handleClick = () => {
    fileInputRef.current?.click()
  }

  const handleFileInputChange = (e) => {
    const file = e.target.files?.[0]
    if (file) {
      handleFileSelect(file)
    }
  }

  const handleDragOver = (e) => {
    e.preventDefault()
    e.stopPropagation()
    setIsDragOver(true)
  }

  const handleDragLeave = (e) => {
    e.preventDefault()
    e.stopPropagation()
    setIsDragOver(false)
  }

  const handleDrop = (e) => {
    e.preventDefault()
    e.stopPropagation()
    setIsDragOver(false)
    
    const file = e.dataTransfer.files?.[0]
    if (file) {
      handleFileSelect(file)
    }
  }

  return (
    <div className="upload-section">
      <div
        className={`upload-area ${isDragOver ? 'active' : ''}`}
        onClick={handleClick}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
      >
        <div className="upload-text">📸 Click or drag image here</div>
        <div className="upload-subtext">
          Drag and drop a plant image or click to browse
        </div>
        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          onChange={handleFileInputChange}
          disabled={loading}
        />
        <button disabled={loading}>
          {loading ? 'Analyzing...' : 'Upload Image'}
        </button>
      </div>
    </div>
  )
}

export default ImageUpload