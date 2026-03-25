import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import './index.css'

import { AuthProvider } from './context/AuthContext'
import { ProgressProvider } from './context/ProgressContext'
import { ChatProvider } from './context/ChatContext'
import { QuizProvider } from './context/QuizContext'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <AuthProvider>
      <ProgressProvider>
        <ChatProvider>
          <QuizProvider>
            <App />
          </QuizProvider>
        </ChatProvider>
      </ProgressProvider>
    </AuthProvider>
  </React.StrictMode>,
)
