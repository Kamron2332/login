import { useState, useEffect } from 'react'
import { LoginForm } from './components/LoginForm'
import { SignupForm } from './components/SignupForm'
import './App.css'

function App() {
  const [currentForm, setCurrentForm] = useState<'login' | 'signup'>('login')
  const [isMobile, setIsMobile] = useState(window.innerWidth < 768)

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 768)
    }

    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [])

  return (
    <div className={`app-container ${isMobile ? 'mobile' : 'desktop'}`}>
      {isMobile ? (
        <div className="mobile-app">
          <div className="mobile-header">
            <h2 className="app-title">Auth</h2>
          </div>

          <div className="mobile-form-container">
            {currentForm === 'login' ? (
              <LoginForm />
            ) : (
              <SignupForm />
            )}
          </div>

          <div className="mobile-tabs">
            <button
              className={`tab-btn ${currentForm === 'login' ? 'active' : ''}`}
              onClick={() => setCurrentForm('login')}
            >
              <span className="tab-icon">🔐</span>
              <span className="tab-label">Sign In</span>
            </button>
            <button
              className={`tab-btn ${currentForm === 'signup' ? 'active' : ''}`}
              onClick={() => setCurrentForm('signup')}
            >
              <span className="tab-icon">✨</span>
              <span className="tab-label">Sign Up</span>
            </button>
          </div>
        </div>
      ) : (
        <div className="auth-card">
          {currentForm === 'login' ? (
            <>
              <LoginForm />
              <p className="form-switch">
                New to our platform?{' '}
                <button
                  onClick={() => setCurrentForm('signup')}
                  className="switch-btn"
                >
                  Sign up
                </button>
              </p>
            </>
          ) : (
            <>
              <SignupForm />
              <p className="form-switch">
                Already have an account?{' '}
                <button
                  onClick={() => setCurrentForm('login')}
                  className="switch-btn"
                >
                  Sign in
                </button>
              </p>
            </>
          )}
        </div>
      )}
    </div>
  )
}

export default App
