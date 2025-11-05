import { useEffect } from 'react';
import { MissionControlHero } from './components/MissionControlHero';
import {
  TrackingSystemSection,
  CommunicationsSection,
  DataAnalyticsSection,
  MissionControlFooter,
} from './components/MissionControlSections';
import './App.css';

function App() {
  useEffect(() => {
    // Smooth scroll behavior
    document.documentElement.style.scrollBehavior = 'smooth';

    // Performance optimization for reduced motion
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (mediaQuery.matches) {
      document.documentElement.style.setProperty('--animation-duration', '0.01s');
    }

    // Add mouse move parallax effect
    const handleMouseMove = (e: MouseEvent) => {
      const x = (e.clientX / window.innerWidth - 0.5) * 20;
      const y = (e.clientY / window.innerHeight - 0.5) * 20;
      document.documentElement.style.setProperty('--mouse-x', `${x}px`);
      document.documentElement.style.setProperty('--mouse-y', `${y}px`);
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);

  return (
    <div className="mission-control-app">
      <MissionControlHero />
      <TrackingSystemSection />
      <CommunicationsSection />
      <DataAnalyticsSection />
      <MissionControlFooter />
    </div>
  );
}

export default App;
