import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
// Import Global Styles LAST to ensure they override defaults
import './index.css' 
import './App.css'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)