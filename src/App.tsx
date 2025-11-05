import { useEffect } from 'react';
import AdvancedHero from './components/AdvancedHero';
import { TechHubSection, AIGencySection, AcademySection, ProductHubSection } from './components/AdvancedSections';
import AdvancedFooter from './components/AdvancedFooter';
import { useSmoothScroll } from './hooks/useSmoothScroll';
import './App.css';

function App() {
  const scrollProgress = useSmoothScroll();

  useEffect(() => {
    document.documentElement.style.scrollBehavior = 'smooth';
  }, []);

  return (
    <div className="app">
      <AdvancedHero scrollProgress={scrollProgress} />
      <TechHubSection />
      <AIGencySection />
      <AcademySection />
      <ProductHubSection />
      <AdvancedFooter />
    </div>
  );
}

export default App;
