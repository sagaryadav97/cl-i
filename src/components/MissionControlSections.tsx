import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { motion } from 'framer-motion';

gsap.registerPlugin(ScrollTrigger);

export const TrackingSystemSection = () => {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.tracking-card', {
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 70%',
        },
        y: 100,
        opacity: 0,
        duration: 0.8,
        stagger: 0.2,
        ease: 'power3.out',
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const trackingFeatures = [
    {
      title: 'Real-Time Positioning',
      description: 'Track satellites and spacecraft with precision down to 1-meter accuracy.',
      icon: '📍',
      metrics: '±1m accuracy',
      status: 'ACTIVE',
    },
    {
      title: 'Orbital Analysis',
      description: 'Advanced algorithms predict orbital paths and potential collision risks.',
      icon: '🔄',
      metrics: '250ms latency',
      status: 'ACTIVE',
    },
    {
      title: 'Signal Monitoring',
      description: 'Monitor telemetry signals from all tracked objects in real-time.',
      icon: '📡',
      metrics: '10GHz bandwidth',
      status: 'ACTIVE',
    },
    {
      title: 'Debris Detection',
      description: 'Identify and track space debris to prevent collisions.',
      icon: '⚠️',
      metrics: '50,000+ objects',
      status: 'ACTIVE',
    },
  ];

  return (
    <section ref={sectionRef} className="tracking-system-section">
      <div className="section-header-mc">
        <div className="section-tag">TRACKING SYSTEMS</div>
        <h2 className="section-title-mc">Advanced Satellite Tracking</h2>
        <p className="section-subtitle-mc">
          Multi-frequency radar systems with global coverage
        </p>
      </div>

      <div className="tracking-grid">
        {trackingFeatures.map((feature, index) => (
          <div key={index} className="tracking-card">
            <div className="card-status">
              <span className="status-indicator-dot"></span>
              <span>{feature.status}</span>
            </div>
            <div className="card-icon">{feature.icon}</div>
            <h3 className="card-title">{feature.title}</h3>
            <p className="card-description">{feature.description}</p>
            <div className="card-metrics">
              <span className="metrics-label">Performance</span>
              <span className="metrics-value">{feature.metrics}</span>
            </div>
            <div className="card-footer">
              <button className="card-button">View Details →</button>
            </div>
          </div>
        ))}
      </div>

      <div className="radar-visualization">
        <div className="radar-circle"></div>
        <div className="radar-circle"></div>
        <div className="radar-circle"></div>
        <div className="radar-sweep"></div>
        <div className="radar-blip" style={{ top: '30%', left: '60%' }}></div>
        <div className="radar-blip" style={{ top: '70%', left: '40%' }}></div>
        <div className="radar-blip" style={{ top: '50%', left: '80%' }}></div>
      </div>
    </section>
  );
};

export const CommunicationsSection = () => {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.comm-feature', {
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 70%',
        },
        x: -100,
        opacity: 0,
        duration: 0.8,
        stagger: 0.15,
        ease: 'power3.out',
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="communications-section">
      <div className="section-content-split">
        <div className="content-left">
          <div className="section-tag">COMMUNICATIONS</div>
          <h2 className="section-title-mc">Deep Space Network</h2>
          <p className="section-text">
            Our advanced communication infrastructure enables reliable data transmission across
            vast distances, supporting missions from Low Earth Orbit to deep space exploration.
          </p>

          <div className="comm-features">
            <div className="comm-feature">
              <div className="feature-number">01</div>
              <div className="feature-content">
                <h4>Ground Station Network</h4>
                <p>15 globally distributed ground stations for 24/7 coverage</p>
              </div>
            </div>
            <div className="comm-feature">
              <div className="feature-number">02</div>
              <div className="feature-content">
                <h4>Multi-Band Support</h4>
                <p>S-band, X-band, and Ka-band communication capabilities</p>
              </div>
            </div>
            <div className="comm-feature">
              <div className="feature-number">03</div>
              <div className="feature-content">
                <h4>Secure Encryption</h4>
                <p>Military-grade AES-256 encryption for all transmissions</p>
              </div>
            </div>
            <div className="comm-feature">
              <div className="feature-number">04</div>
              <div className="feature-content">
                <h4>Redundant Systems</h4>
                <p>Triple redundancy ensures zero data loss</p>
              </div>
            </div>
          </div>

          <button className="section-cta">
            Explore Network <span>→</span>
          </button>
        </div>

        <div className="content-right">
          <div className="data-visualization">
            <div className="data-stream">
              <div className="stream-header">
                <span className="stream-label">UPLINK STREAM</span>
                <span className="stream-status">TRANSMITTING</span>
              </div>
              <div className="stream-bars">
                {[...Array(12)].map((_, i) => (
                  <div
                    key={i}
                    className="stream-bar"
                    style={{ animationDelay: `${i * 0.1}s` }}
                  ></div>
                ))}
              </div>
            </div>
            <div className="data-stream">
              <div className="stream-header">
                <span className="stream-label">DOWNLINK STREAM</span>
                <span className="stream-status">RECEIVING</span>
              </div>
              <div className="stream-bars">
                {[...Array(12)].map((_, i) => (
                  <div
                    key={i}
                    className="stream-bar"
                    style={{ animationDelay: `${i * 0.1 + 0.5}s` }}
                  ></div>
                ))}
              </div>
            </div>
            <div className="bandwidth-meter">
              <div className="meter-label">BANDWIDTH UTILIZATION</div>
              <div className="meter-bar">
                <div className="meter-fill" style={{ width: '73%' }}></div>
              </div>
              <div className="meter-value">73% (7.3 Gbps)</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export const DataAnalyticsSection = () => {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.analytics-panel', {
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 70%',
        },
        scale: 0.8,
        opacity: 0,
        duration: 0.8,
        stagger: 0.1,
        ease: 'power3.out',
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="data-analytics-section">
      <div className="section-header-mc">
        <div className="section-tag">DATA ANALYTICS</div>
        <h2 className="section-title-mc">Mission Intelligence</h2>
        <p className="section-subtitle-mc">
          AI-powered analytics for predictive mission planning
        </p>
      </div>

      <div className="analytics-grid">
        <motion.div
          className="analytics-panel large"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="panel-header">
            <h3>Telemetry Dashboard</h3>
            <span className="panel-badge">LIVE</span>
          </div>
          <div className="telemetry-chart">
            <div className="chart-line">
              {[...Array(50)].map((_, i) => (
                <div
                  key={i}
                  className="chart-point"
                  style={{
                    height: `${30 + Math.random() * 70}%`,
                    animationDelay: `${i * 0.02}s`,
                  }}
                ></div>
              ))}
            </div>
          </div>
          <div className="telemetry-stats">
            <div className="stat">
              <span className="stat-label">Altitude</span>
              <span className="stat-value">408 km</span>
            </div>
            <div className="stat">
              <span className="stat-label">Velocity</span>
              <span className="stat-value">7.66 km/s</span>
            </div>
            <div className="stat">
              <span className="stat-label">Temperature</span>
              <span className="stat-value">-18°C</span>
            </div>
          </div>
        </motion.div>

        <motion.div
          className="analytics-panel"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          <div className="panel-header">
            <h3>System Health</h3>
          </div>
          <div className="health-indicators">
            <div className="health-item">
              <span className="health-label">Power Systems</span>
              <div className="health-bar">
                <div className="health-fill" style={{ width: '95%' }}></div>
              </div>
              <span className="health-value">95%</span>
            </div>
            <div className="health-item">
              <span className="health-label">Communications</span>
              <div className="health-bar">
                <div className="health-fill" style={{ width: '88%' }}></div>
              </div>
              <span className="health-value">88%</span>
            </div>
            <div className="health-item">
              <span className="health-label">Navigation</span>
              <div className="health-bar">
                <div className="health-fill" style={{ width: '100%' }}></div>
              </div>
              <span className="health-value">100%</span>
            </div>
          </div>
        </motion.div>

        <motion.div
          className="analytics-panel"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <div className="panel-header">
            <h3>Orbital Elements</h3>
          </div>
          <div className="orbital-data">
            <div className="data-row">
              <span className="data-label">Semi-major axis:</span>
              <span className="data-value">6785 km</span>
            </div>
            <div className="data-row">
              <span className="data-label">Eccentricity:</span>
              <span className="data-value">0.0001</span>
            </div>
            <div className="data-row">
              <span className="data-label">Inclination:</span>
              <span className="data-value">51.64°</span>
            </div>
            <div className="data-row">
              <span className="data-label">Period:</span>
              <span className="data-value">92.68 min</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export const MissionControlFooter = () => {
  return (
    <footer className="mission-control-footer">
      <div className="footer-content">
        <div className="footer-section">
          <h3>MISSION CONTROL</h3>
          <p>Advanced Space Operations Management</p>
          <div className="footer-social">
            <a href="#" className="social-link">Twitter</a>
            <a href="#" className="social-link">LinkedIn</a>
            <a href="#" className="social-link">GitHub</a>
          </div>
        </div>

        <div className="footer-section">
          <h4>Systems</h4>
          <ul className="footer-links">
            <li><a href="#">Satellite Tracking</a></li>
            <li><a href="#">Communications</a></li>
            <li><a href="#">Data Analytics</a></li>
            <li><a href="#">Mission Planning</a></li>
          </ul>
        </div>

        <div className="footer-section">
          <h4>Resources</h4>
          <ul className="footer-links">
            <li><a href="#">Documentation</a></li>
            <li><a href="#">API Reference</a></li>
            <li><a href="#">Support</a></li>
            <li><a href="#">Contact</a></li>
          </ul>
        </div>

        <div className="footer-section">
          <h4>Contact</h4>
          <p>Email: ops@missioncontrol.space</p>
          <p>Phone: +1 (555) 123-4567</p>
          <div className="footer-badge">
            <span className="badge-dot"></span>
            <span>System Operational</span>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <p>&copy; 2025 Mission Control. All rights reserved.</p>
        <div className="footer-legal">
          <a href="#">Privacy Policy</a>
          <a href="#">Terms of Service</a>
          <a href="#">Security</a>
        </div>
      </div>
    </footer>
  );
};
