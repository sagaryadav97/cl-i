import { useEffect, useRef, type ReactNode } from 'react';
import { motion, useInView } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface AdvancedSectionProps {
  id: string;
  title: string;
  subtitle: string;
  children: ReactNode;
  theme?: 'purple' | 'blue' | 'pink' | 'cyan';
}

export default function AdvancedSection({
  id,
  title,
  subtitle,
  children,
  theme = 'purple',
}: AdvancedSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const isInView = useInView(sectionRef, { once: false, amount: 0.2 });

  const themeColors = {
    purple: { start: '#667eea', end: '#764ba2' },
    blue: { start: '#4facfe', end: '#00f2fe' },
    pink: { start: '#f093fb', end: '#f5576c' },
    cyan: { start: '#4facfe', end: '#00f2fe' },
  };

  useEffect(() => {
    if (!sectionRef.current || !titleRef.current) return;

    const ctx = gsap.context(() => {
      // Title animation with liquid effect
      gsap.from(titleRef.current, {
        scrollTrigger: {
          trigger: titleRef.current,
          start: 'top 85%',
          end: 'top 30%',
          scrub: 1,
        },
        y: 100,
        opacity: 0,
        scale: 0.8,
        rotateX: 45,
      });

      // Background liquid morph
      gsap.to(sectionRef.current, {
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top center',
          end: 'bottom center',
          scrub: 1,
        },
        '--liquid-intensity': '1',
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id={id}
      className={`advanced-section theme-${theme}`}
      style={{
        '--theme-start': themeColors[theme].start,
        '--theme-end': themeColors[theme].end,
        '--liquid-intensity': '0',
      } as React.CSSProperties}
    >
      <div className="section-liquid-bg">
        <div className="liquid-blob blob-1"></div>
        <div className="liquid-blob blob-2"></div>
        <div className="liquid-blob blob-3"></div>
      </div>

      <div className="section-content-advanced">
        <motion.div
          className="section-header"
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : { opacity: 0 }}
          transition={{ duration: 0.8 }}
        >
          <motion.div
            className="section-number"
            initial={{ scale: 0, rotate: -180 }}
            animate={isInView ? { scale: 1, rotate: 0 } : { scale: 0, rotate: -180 }}
            transition={{ type: 'spring', stiffness: 100 }}
          >
            <span className="number-glow"></span>
            {id.padStart(2, '0')}
          </motion.div>

          <h2 ref={titleRef} className="section-title-advanced">
            {title.split('').map((char, i) => (
              <motion.span
                key={i}
                className="title-char"
                initial={{ opacity: 0, y: 50 }}
                animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
                transition={{ delay: i * 0.03, duration: 0.5 }}
              >
                {char === ' ' ? '\u00A0' : char}
              </motion.span>
            ))}
          </h2>

          <motion.p
            className="section-subtitle-advanced"
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ delay: 0.3, duration: 0.8 }}
          >
            {subtitle}
          </motion.p>
        </motion.div>

        <div className="section-body">{children}</div>
      </div>

      <div className="section-decoration">
        <svg className="liquid-wave" viewBox="0 0 1200 120" preserveAspectRatio="none">
          <motion.path
            d="M0,0 C300,80 600,80 900,40 C1050,20 1200,60 1200,60 L1200,120 L0,120 Z"
            fill={`url(#gradient-${theme})`}
            initial={{ d: 'M0,0 C300,80 600,80 900,40 C1050,20 1200,60 1200,60 L1200,120 L0,120 Z' }}
            animate={{
              d: [
                'M0,0 C300,80 600,80 900,40 C1050,20 1200,60 1200,60 L1200,120 L0,120 Z',
                'M0,0 C300,40 600,100 900,80 C1050,70 1200,40 1200,40 L1200,120 L0,120 Z',
                'M0,0 C300,80 600,80 900,40 C1050,20 1200,60 1200,60 L1200,120 L0,120 Z',
              ],
            }}
            transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
          />
          <defs>
            <linearGradient id={`gradient-${theme}`} x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor={themeColors[theme].start} stopOpacity="0.3" />
              <stop offset="100%" stopColor={themeColors[theme].end} stopOpacity="0.3" />
            </linearGradient>
          </defs>
        </svg>
      </div>
    </section>
  );
}
