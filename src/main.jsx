import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import { AuthProvider } from './features/auth/authContext'
import AppTheme from './features/theme/themeContext'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <AppTheme>
      <AuthProvider>
        <App />
      </AuthProvider>
    </AppTheme>
  </StrictMode>,
)