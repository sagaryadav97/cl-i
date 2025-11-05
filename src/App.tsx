import { useEffect } from 'react';
import OptimizedHero from './components/OptimizedHero';
import {
  TechHubContent,
  AIGencyContent,
  AcademyContent,
  ProductHubContent,
} from './components/ContentSections';
import OptimizedFooter from './components/OptimizedFooter';
import { useSmoothScroll } from './hooks/useSmoothScroll';
import './App.css';

function App() {
  const scrollProgress = useSmoothScroll();

  useEffect(() => {
    // Performance optimization: reduce motion for low-end devices
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (mediaQuery.matches) {
      document.documentElement.style.setProperty('--animation-duration', '0.01s');
    }
  }, []);

  return (
    <div className="app">
      <OptimizedHero scrollProgress={scrollProgress} />
      <TechHubContent />
      <AIGencyContent />
      <AcademyContent />
      <ProductHubContent />
      <OptimizedFooter />
    </div>
  );
}

export default App;
