import React from 'react'

function Results({ disease, uploadedImage }) {
  if (!disease) return null

  return (
    <div className="results">
      {uploadedImage && (
        <img src={uploadedImage} alt="Uploaded plant" className="preview-image" />
      )}
      
      <div className="disease-name">
        🔍 {disease.name || 'Disease Analysis Results'}
      </div>

      {disease.symptoms && disease.symptoms.length > 0 && (
        <div className="result-section">
          <h3>📋 Symptoms</h3>
          <ul>
            {disease.symptoms.map((symptom, idx) => (
              <li key={idx}>{symptom}</li>
            ))}
          </ul>
        </div>
      )}

      {disease.causes && disease.causes.length > 0 && (
        <div className="result-section">
          <h3>🔬 Why It Happens (Causes)</h3>
          <ul>
            {disease.causes.map((cause, idx) => (
              <li key={idx}>{cause}</li>
            ))}
          </ul>
        </div>
      )}

      {disease.solutions && disease.solutions.length > 0 && (
        <div className="result-section">
          <h3>💊 How to Solve It (Solutions)</h3>
          {disease.solutions.map((solution, idx) => (
            <div key={idx} className="solution-step">
              <span className="solution-step-number">{solution.step}</span>
              <span className="solution-step-text">{solution.description}</span>
            </div>
          ))}
        </div>
      )}

      {disease.prevention && disease.prevention.length > 0 && (
        <div className="result-section">
          <h3>🛡️ Prevention Tips</h3>
          <ul>
            {disease.prevention.map((tip, idx) => (
              <li key={idx}>{tip}</li>
            ))}
          </ul>
        </div>
      )}

      {disease.severity && (
        <div className="result-section">
          <h3>⚠️ Severity Level: <span style={{ color: '#764ba2' }}>{disease.severity}</span></h3>
        </div>
      )}
    </div>
  )
}

export default Results