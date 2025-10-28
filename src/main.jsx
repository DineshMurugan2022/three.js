import React from 'react'
import ReactDOM from 'react-dom/client'
import TestPage from './TestPage'
import DiagnosticPage from './DiagnosticPage'
import './index.css'

// For now, we'll use the test page
// In a production environment, you might want to conditionally render
// based on URL or other factors
const Page = window.location.search.includes('diagnostic') ? DiagnosticPage : TestPage

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <Page />
  </React.StrictMode>,
)