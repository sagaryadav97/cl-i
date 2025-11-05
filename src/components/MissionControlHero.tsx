import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { MissionControlScene } from './MissionControlScene';

export const MissionControlHero = () => {
  const titleRef = useRef<HTMLDivElement>(null);
  const subtitleRef = useRef<HTMLDivElement>(null);
  const statsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Title animation
      if (titleRef.current) {
        gsap.from(titleRef.current.children, {
          y: 100,
          opacity: 0,
          duration: 1,
          stagger: 0.1,
          ease: 'power4.out',
        });
      }

      // Subtitle animation
      if (subtitleRef.current) {
        gsap.from(subtitleRef.current, {
          y: 50,
          opacity: 0,
          duration: 1,
          delay: 0.5,
          ease: 'power3.out',
        });
      }

      // Stats animation
      if (statsRef.current) {
        gsap.from(statsRef.current.children, {
          scale: 0,
          opacity: 0,
          duration: 0.8,
          stagger: 0.1,
          delay: 1,
          ease: 'back.out(1.7)',
        });
      }
    });

    return () => ctx.revert();
  }, []);

  return (
    <section className="mission-control-hero">
      <div className="hero-3d-background">
        <MissionControlScene />
      </div>

      <div className="hero-overlay"></div>

      <div className="hero-content">
        <div className="status-indicator">
          <span className="status-dot"></span>
          <span className="status-text">SYSTEM OPERATIONAL</span>
        </div>

        <div ref={titleRef} className="hero-title-mc">
          <div className="title-line">MISSION</div>
          <div className="title-line">CONTROL</div>
        </div>

        <div ref={subtitleRef} className="hero-subtitle-mc">
          Advanced Space Operations Management System
          <br />
          Real-time satellite tracking & spacecraft coordination
        </div>

        <div ref={statsRef} className="hero-stats-mc">
          <div className="stat-card">
            <div className="stat-icon">🛰️</div>
            <div className="stat-value">150+</div>
            <div className="stat-label">Active Satellites</div>
          </div>
          <div className="stat-card">
            <div className="stat-icon">🚀</div>
            <div className="stat-value">24</div>
            <div className="stat-label">Spacecraft Tracked</div>
          </div>
          <div className="stat-card">
            <div className="stat-icon">🌍</div>
            <div className="stat-value">99.9%</div>
            <div className="stat-label">Uptime</div>
          </div>
          <div className="stat-card">
            <div className="stat-icon">⚡</div>
            <div className="stat-value">24/7</div>
            <div className="stat-label">Monitoring</div>
          </div>
        </div>

        <div className="hero-cta">
          <button className="cta-primary-mc">
            <span>Launch Dashboard</span>
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
              <path
                d="M4 10H16M16 10L11 5M16 10L11 15"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>
          <button className="cta-secondary-mc">
            <span>View Demo</span>
          </button>
        </div>

        <div className="scroll-indicator-mc">
          <div className="scroll-line"></div>
          <div className="scroll-text">Scroll to explore</div>
        </div>
      </div>

      {/* Grid overlay for tech aesthetic */}
      <div className="grid-overlay"></div>

      {/* Corner UI elements */}
      <div className="corner-ui top-left">
        <div className="corner-line"></div>
        <div className="corner-text">MC-01</div>
      </div>
      <div className="corner-ui top-right">
        <div className="corner-line"></div>
        <div className="corner-text">ACTIVE</div>
      </div>
      <div className="corner-ui bottom-left">
        <div className="corner-line"></div>
        <div className="corner-text">v2.5.1</div>
      </div>
      <div className="corner-ui bottom-right">
        <div className="corner-line"></div>
        <div className="corner-text">SECURE</div>
      </div>
    </section>
  );
};
