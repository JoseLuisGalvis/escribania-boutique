import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'

// Bootstrap CSS
import 'bootstrap/dist/css/bootstrap.min.css'

// AOS animations
import 'aos/dist/aos.css'

// Global custom styles (after Bootstrap to allow overrides)
import './styles/variables.css'
import './styles/global.css'
import './styles/typography.css'
import './styles/animations.css'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
)
