import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import Search from './Search.jsx'
import Product from './Product.jsx'
import AboutUs from './AboutUs.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
    <Search/>
    <Product/>
    <AboutUs/>
  </StrictMode>,
)
