import React from 'react'
import ReactDOM from 'react-dom/client'

// ✅ Make sure this line is here
import './index.css'

import App from './App.tsx'

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
)