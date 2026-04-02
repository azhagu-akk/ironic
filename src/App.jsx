import React from "react";
import HeroSection from "./components/HeroSection";
import FeatureSection from "./components/FeatureSection";
import BrandsSection from "./components/BrandSection";
import Timeline from "./components/Timeline";
import TeamShowcase from "./components/TeamShowcase";
import ICOSummary from "./components/ICOsummary";
import Footer from "./components/Footer"


function App() {
  return (
    <>
     <HeroSection />
    <FeatureSection />
    <BrandsSection />
    <Timeline />
    <TeamShowcase />
    <ICOSummary />
      <Footer />
      </>
    
  );
}

export default App;
