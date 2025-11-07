import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import App from './App'
import { AuthProvider } from './contexts/AuthContext' // فقط إذا عندك ملف AuthContext
import './index.css'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
      <AuthProvider>   {/* لازم يكون موجود لو عندك useAuth */}
        <App />
      </AuthProvider>
    </BrowserRouter>
  </React.StrictMode>,
)
