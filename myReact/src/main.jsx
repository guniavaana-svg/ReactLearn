import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import TestContext from "./TestContext.jsx"

createRoot(document.getElementById('root')).render(
<TestContext>
  <StrictMode>
    <App />
  </StrictMode>
</TestContext>
)
