import React from 'react';
import StarFieldBg from './components/StarFieldBg';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import SkillsGalaxy from './components/SkillsGalaxy';
import Projects from './components/Projects';
import Education from './components/Education';
import Contact from './components/Contact';
import Footer from './components/Footer';
import { LocationSection, ResumeSection, InsightsSection } from './components/PortfolioExtras';

function App() {
  return (
    <>
      <StarFieldBg />
      <Navbar />
      <main>
        <Hero />
        <About />
        <SkillsGalaxy />
        <Projects />
        <ResumeSection />
        <InsightsSection />
        <Education />
        <Contact />
        <LocationSection />
      </main>
      <Footer />
    </>
  );
}

export default App;
