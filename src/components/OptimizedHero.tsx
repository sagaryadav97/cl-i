import { useEffect, useRef, memo } from 'react';
import { motion, useTransform, useScroll } from 'framer-motion';
import gsap from 'gsap';
import OptimizedLiquidScene from './OptimizedLiquidScene';

interface OptimizedHeroProps {
  scrollProgress: number;
}

const OptimizedHero = memo(({ scrollProgress }: OptimizedHeroProps) => {
  const heroRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll();

  const y = useTransform(scrollYProgress, [0, 1], [0, 300]);
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

  useEffect(() => {
    if (!titleRef.current) return;

    const words = titleRef.current.querySelectorAll('.word');

    gsap.fromTo(
      words,
      { opacity: 0, y: 100, rotationX: -90 },
      {
        opacity: 1,
        y: 0,
        rotationX: 0,
        stagger: 0.1,
        duration: 1.2,
        ease: 'power4.out',
        delay: 0.3,
      }
    );
  }, []);

  return (
    <section ref={heroRef} className="optimized-hero">
      <div className="liquid-canvas-container">
        <OptimizedLiquidScene scrollProgress={scrollProgress} />
      </div>

      <motion.div className="hero-content-optimized" style={{ y, opacity }}>
        {/* Premium Badge */}
        <motion.div
          className="premium-badge"
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.1, type: 'spring', stiffness: 200 }}
        >
          <span className="badge-icon">✨</span>
          <span className="badge-text">Premium Technology Studio</span>
          <span className="badge-pulse-dot"></span>
        </motion.div>

        {/* Main Title */}
        <div ref={titleRef} className="hero-title-optimized">
          <div className="word">Bugs</div>
          <div className="word">and</div>
          <div className="word">Errors</div>
          <div className="word studio-word">Studio</div>
        </div>

        {/* Tagline */}
        <motion.h2
          className="hero-tagline"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.4, duration: 0.8 }}
        >
          Where Innovation Meets Excellence
        </motion.h2>

        {/* Description */}
        <motion.p
          className="hero-description-optimized"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.7, duration: 0.8 }}
        >
          We transform ambitious ideas into powerful digital solutions using cutting-edge AI,
          IoT, and emerging technologies. From concept to deployment, we build the future.
        </motion.p>

        {/* Stats */}
        <motion.div
          className="hero-stats"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2, duration: 1 }}
        >
          {[
            { value: '500+', label: 'Projects Delivered' },
            { value: '50+', label: 'Team Members' },
            { value: '98%', label: 'Client Satisfaction' },
            { value: '24/7', label: 'Support Available' },
          ].map((stat, i) => (
            <motion.div
              key={i}
              className="stat-item-hero"
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 2.1 + i * 0.1, type: 'spring' }}
            >
              <div className="stat-value">{stat.value}</div>
              <div className="stat-label">{stat.label}</div>
            </motion.div>
          ))}
        </motion.div>

        {/* CTA Buttons */}
        <motion.div
          className="hero-cta-optimized"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 2.5, duration: 0.8 }}
        >
          <motion.button
            className="btn-primary-hero"
            whileHover={{ scale: 1.05, boxShadow: '0 20px 60px rgba(102, 126, 234, 0.4)' }}
            whileTap={{ scale: 0.98 }}
          >
            <span className="btn-text">Start Your Project</span>
            <span className="btn-arrow">→</span>
          </motion.button>

          <motion.button
            className="btn-secondary-hero"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.98 }}
          >
            <span className="btn-icon">▶</span>
            <span className="btn-text">Watch Showreel</span>
          </motion.button>
        </motion.div>

        {/* Scroll Indicator */}
        <motion.div
          className="scroll-prompt"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 3, duration: 1 }}
          style={{ opacity: useTransform(scrollYProgress, [0, 0.1], [1, 0]) }}
        >
          <div className="scroll-mouse">
            <div className="scroll-wheel"></div>
          </div>
          <span className="scroll-text">Scroll to explore</span>
        </motion.div>
      </motion.div>

      {/* Floating Elements */}
      <div className="hero-floating-elements">
        {[...Array(8)].map((_, i) => (
          <motion.div
            key={i}
            className="floating-orb-optimized"
            style={{
              left: `${15 + i * 12}%`,
              top: `${20 + (i % 3) * 25}%`,
            }}
            animate={{
              y: [0, -20, 0],
              opacity: [0.3, 0.6, 0.3],
            }}
            transition={{
              duration: 3 + i * 0.5,
              repeat: Infinity,
              ease: 'easeInOut',
              delay: i * 0.2,
            }}
          />
        ))}
      </div>
    </section>
  );
});

OptimizedHero.displayName = 'OptimizedHero';

export default OptimizedHero;
