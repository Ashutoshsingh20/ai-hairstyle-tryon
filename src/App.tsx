import { useState, useRef, useEffect } from 'react'
import './App.css'

interface Hairstyle {
  id: string
  name: string
  image: string
  description: string
}

function App() {
  const [selectedStyle, setSelectedStyle] = useState<Hairstyle | null>(null)
  const [isCameraActive, setIsCameraActive] = useState(false)
  const [capturedImage, setCapturedImage] = useState<string | null>(null)
  const videoRef = useRef<HTMLVideoElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)

  const hairstyles: Hairstyle[] = [
    {
      id: '1',
      name: 'Long Waves',
      image: '🌊',
      description: 'Flowing wavy hair with natural volume'
    },
    {
      id: '2',
      name: 'Short Pixie',
      image: '✨',
      description: 'Edgy and modern short cut'
    },
    {
      id: '3',
      name: 'Bob Cut',
      image: '💇',
      description: 'Classic bob with clean lines'
    },
    {
      id: '4',
      name: 'Curly Afro',
      image: '🌀',
      description: 'Natural curls with volume'
    },
    {
      id: '5',
      name: 'Sleek Straight',
      image: '💫',
      description: 'Straight and polished look'
    },
    {
      id: '6',
      name: 'Messy Bun',
      image: '🎀',
      description: 'Casual updo style'
    }
  ]

  const startCamera = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ 
        video: { facingMode: 'user' } 
      })
      if (videoRef.current) {
        videoRef.current.srcObject = stream
        setIsCameraActive(true)
      }
    } catch (err) {
      console.error('Error accessing camera:', err)
      alert('Unable to access camera. Please grant camera permissions.')
    }
  }

  const stopCamera = () => {
    if (videoRef.current && videoRef.current.srcObject) {
      const stream = videoRef.current.srcObject as MediaStream
      stream.getTracks().forEach(track => track.stop())
      videoRef.current.srcObject = null
      setIsCameraActive(false)
    }
  }

  const capturePhoto = () => {
    if (videoRef.current && canvasRef.current) {
      const canvas = canvasRef.current
      const video = videoRef.current
      canvas.width = video.videoWidth
      canvas.height = video.videoHeight
      const ctx = canvas.getContext('2d')
      if (ctx) {
        ctx.drawImage(video, 0, 0)
        const imageData = canvas.toDataURL('image/png')
        setCapturedImage(imageData)
        stopCamera()
      }
    }
  }

  const retakePhoto = () => {
    setCapturedImage(null)
    startCamera()
  }

  const shareResult = () => {
    if (capturedImage) {
      alert('Share functionality would integrate with social media APIs in production!')
    }
  }

  useEffect(() => {
    return () => {
      stopCamera()
    }
  }, [])

  return (
    <div className="app">
      <header className="header">
        <h1>💇 AI Hairstyle Try-On</h1>
        <p>Try different hairstyles instantly with AI</p>
      </header>

      <main className="main">
        {!isCameraActive && !capturedImage && (
          <div className="welcome-section">
            <div className="welcome-card">
              <h2>Welcome to AI Hairstyle Try-On!</h2>
              <p>See yourself with different hairstyles before making the cut</p>
              <button className="primary-btn" onClick={startCamera}>
                📸 Start Try-On
              </button>
            </div>

            <div className="features">
              <div className="feature">
                <span className="feature-icon">✨</span>
                <h3>Instant Preview</h3>
                <p>See results in real-time</p>
              </div>
              <div className="feature">
                <span className="feature-icon">🎨</span>
                <h3>Multiple Styles</h3>
                <p>Choose from trending looks</p>
              </div>
              <div className="feature">
                <span className="feature-icon">📱</span>
                <h3>Easy Sharing</h3>
                <p>Share with friends instantly</p>
              </div>
            </div>
          </div>
        )}

        {isCameraActive && (
          <div className="camera-section">
            <div className="camera-container">
              <video 
                ref={videoRef} 
                autoPlay 
                playsInline
                className="video-feed"
              />
              <canvas ref={canvasRef} style={{ display: 'none' }} />
              
              {selectedStyle && (
                <div className="style-overlay">
                  <div className="style-preview">
                    <span className="style-emoji">{selectedStyle.image}</span>
                    <p>{selectedStyle.name}</p>
                  </div>
                </div>
              )}
            </div>

            <div className="camera-controls">
              <button className="secondary-btn" onClick={stopCamera}>
                ❌ Cancel
              </button>
              <button 
                className="primary-btn capture-btn" 
                onClick={capturePhoto}
                disabled={!selectedStyle}
              >
                📷 Capture
              </button>
            </div>

            {!selectedStyle && (
              <p className="hint">👇 Select a hairstyle below to preview</p>
            )}
          </div>
        )}

        {capturedImage && (
          <div className="result-section">
            <div className="result-container">
              <img src={capturedImage} alt="Captured" className="captured-image" />
              {selectedStyle && (
                <div className="result-overlay">
                  <div className="result-badge">
                    <span className="badge-emoji">{selectedStyle.image}</span>
                    <span className="badge-text">{selectedStyle.name}</span>
                  </div>
                </div>
              )}
            </div>

            <div className="result-controls">
              <button className="secondary-btn" onClick={retakePhoto}>
                🔄 Try Again
              </button>
              <button className="primary-btn" onClick={shareResult}>
                📤 Share
              </button>
            </div>
          </div>
        )}

        {(isCameraActive || capturedImage) && (
          <div className="styles-section">
            <h3>Choose Your Style</h3>
            <div className="styles-grid">
              {hairstyles.map(style => (
                <div
                  key={style.id}
                  className={`style-card ${selectedStyle?.id === style.id ? 'selected' : ''}`}
                  onClick={() => setSelectedStyle(style)}
                >
                  <span className="style-icon">{style.image}</span>
                  <h4>{style.name}</h4>
                  <p>{style.description}</p>
                </div>
              ))}
            </div>
          </div>
        )}
      </main>

      <footer className="footer">
        <p>Made with AI • Try different looks risk-free</p>
      </footer>
    </div>
  )
}

export default App
