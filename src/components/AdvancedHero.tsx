import { useEffect, useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import gsap from 'gsap';
import LiquidScene from './LiquidScene';

interface AdvancedHeroProps {
  scrollProgress: number;
}

export default function AdvancedHero({ scrollProgress }: AdvancedHeroProps) {
  const heroRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const { scrollYProgress } = useScroll();

  const y = useTransform(scrollYProgress, [0, 1], [0, 200]);
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.5], [1, 0.8]);

  useEffect(() => {
    if (!titleRef.current) return;

    const letters = titleRef.current.textContent?.split('') || [];
    titleRef.current.innerHTML = '';

    letters.forEach((letter, i) => {
      const span = document.createElement('span');
      span.textContent = letter === ' ' ? '\u00A0' : letter;
      span.className = 'letter';
      span.style.setProperty('--i', i.toString());
      titleRef.current?.appendChild(span);
    });

    gsap.from('.letter', {
      opacity: 0,
      y: 100,
      rotateX: -90,
      stagger: 0.03,
      duration: 1,
      ease: 'power4.out',
      delay: 0.3,
    });
  }, []);

  return (
    <section ref={heroRef} className="advanced-hero">
      <div className="liquid-scene-container">
        <LiquidScene scrollProgress={scrollProgress} intensity={1.5} showBlobs={true} />
      </div>

      <motion.div className="hero-content" style={{ y, opacity, scale }}>
        <motion.div
          className="hero-badge"
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.1, duration: 0.8, type: 'spring' }}
        >
          <span className="badge-pulse"></span>
          Innovation Studio
        </motion.div>

        <h1 ref={titleRef} className="hero-title-advanced">
          Bugs and Errors Studio
        </h1>

        <motion.p
          className="hero-subtitle-advanced"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.2, duration: 0.8 }}
        >
          Transforming Ideas into Digital Realities
        </motion.p>

        <motion.div
          className="hero-features"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.6, duration: 1 }}
        >
          {['Tech Hub', 'AI Gency', 'Academy', 'Product Hub'].map((item, i) => (
            <motion.div
              key={item}
              className="feature-item"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 1.8 + i * 0.1 }}
              whileHover={{ scale: 1.1, x: 10 }}
            >
              <span className="feature-dot"></span>
              {item}
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          className="hero-cta"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 2.2, duration: 0.8 }}
        >
          <motion.button
            className="cta-button primary"
            whileHover={{ scale: 1.05, boxShadow: '0 20px 60px rgba(102, 126, 234, 0.4)' }}
            whileTap={{ scale: 0.95 }}
          >
            Explore Our Work
            <span className="button-glow"></span>
          </motion.button>
          <motion.button
            className="cta-button secondary"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Get in Touch
          </motion.button>
        </motion.div>

        <motion.div
          className="scroll-indicator-advanced"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2.8, duration: 1, repeat: Infinity, repeatType: 'reverse' }}
        >
          <div className="scroll-line"></div>
          <div className="scroll-text">Scroll to discover</div>
        </motion.div>
      </motion.div>

      {/* Floating particles */}
      <div className="particles-container">
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            className="particle"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              '--delay': `${Math.random() * 5}s`,
              '--duration': `${10 + Math.random() * 10}s`,
            } as React.CSSProperties}
            initial={{ opacity: 0 }}
            animate={{ opacity: [0, 0.6, 0] }}
            transition={{
              delay: Math.random() * 3,
              duration: 3 + Math.random() * 2,
              repeat: Infinity,
            }}
          />
        ))}
      </div>
    </section>
  );
}
