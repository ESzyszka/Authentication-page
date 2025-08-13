import { useState } from 'react'
import { LoginForm } from './components/LoginForm.jsx'
import { SignupForm } from './components/SignupForm.jsx'
import './App.css'

function App() {
  const [currentForm, setCurrentForm] = useState('login') // 'login' or 'signup'

  const switchToSignup = () => {
    setCurrentForm('signup')
  }

  const switchToLogin = () => {
    setCurrentForm('login')
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 flex items-center justify-center p-4">
      {/* Background decoration */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-purple-300 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-blue-300 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob animation-delay-2000"></div>
        <div className="absolute top-40 left-40 w-80 h-80 bg-pink-300 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob animation-delay-4000"></div>
      </div>

      {/* Main content */}
      <div className="relative z-10 w-full max-w-md">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">
            {currentForm === 'login' ? 'Welcome Back' : 'Join Us Today'}
          </h1>
          <p className="text-gray-600">
            {currentForm === 'login' 
              ? 'Sign in to your account to continue' 
              : 'Create your account to get started'
            }
          </p>
        </div>

        {/* Form container with smooth transition */}
        <div className="transition-all duration-500 ease-in-out">
          {currentForm === 'login' ? (
            <LoginForm onSwitchToSignup={switchToSignup} />
          ) : (
            <SignupForm onSwitchToLogin={switchToLogin} />
          )}
        </div>

        {/* Footer */}
        <div className="text-center mt-8 text-sm text-gray-500">
          <p>© 2024 Authentication Forms. All rights reserved.</p>
        </div>
      </div>
    </div>
  )
}

export default App

