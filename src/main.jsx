import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import FeatureSection from './components/FeatureSection.jsx';
import BrandsSection from './components/BrandSection.jsx';
import TeamShowcase from './components/TeamShowcase.jsx';
import ICOSummary from './components/ICOsummary.jsx';
import Footer from './components/Footer.jsx';
import Timeline from './components/Timeline.jsx';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
   
  </StrictMode>,
)
