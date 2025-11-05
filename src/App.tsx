import { useEffect } from 'react';
import Hero from './components/Hero';
import TechHub from './components/TechHub';
import AIGency from './components/AIGency';
import Academy from './components/Academy';
import ProductHub from './components/ProductHub';
import Footer from './components/Footer';
import { useSmoothScroll } from './hooks/useSmoothScroll';
import './App.css';

function App() {
  const scrollProgress = useSmoothScroll();

  useEffect(() => {
    // Prevent default scrollbar styling
    document.documentElement.style.scrollBehavior = 'smooth';
  }, []);

  return (
    <div className="app">
      <Hero scrollProgress={scrollProgress} />
      <TechHub />
      <AIGency />
      <Academy />
      <ProductHub />
      <Footer />
    </div>
  );
}

export default App;
