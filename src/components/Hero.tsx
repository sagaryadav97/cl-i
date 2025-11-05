import { useEffect, useRef } from 'react';
import { Canvas } from '@react-three/fiber';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import LiquidDistortion from './LiquidDistortion';

interface HeroProps {
  scrollProgress: number;
}

export default function Hero({ scrollProgress }: HeroProps) {
  const titleRef = useRef<HTMLHeadingElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(titleRef.current, {
        opacity: 0,
        y: 100,
        duration: 1.5,
        ease: 'power4.out',
        delay: 0.2,
      });

      gsap.from(subtitleRef.current, {
        opacity: 0,
        y: 50,
        duration: 1.5,
        ease: 'power4.out',
        delay: 0.6,
      });
    });

    return () => ctx.revert();
  }, []);

  return (
    <section className="hero">
      <div className="liquid-background">
        <Canvas camera={{ position: [0, 0, 5], fov: 75 }}>
          <LiquidDistortion scrollProgress={scrollProgress} />
        </Canvas>
      </div>

      <div className="hero-content">
        <motion.h1
          ref={titleRef}
          className="hero-title"
          style={{
            opacity: 1 - scrollProgress * 2,
            transform: `translateY(${scrollProgress * 100}px)`,
          }}
        >
          Bugs and Errors Studio
        </motion.h1>

        <motion.p
          ref={subtitleRef}
          className="hero-subtitle"
          style={{
            opacity: 1 - scrollProgress * 2,
            transform: `translateY(${scrollProgress * 80}px)`,
          }}
        >
          Innovating the Future with Cutting-Edge Technology
        </motion.p>

        <motion.div
          className="hero-description"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2, duration: 1 }}
          style={{
            opacity: 1 - scrollProgress * 2,
          }}
        >
          <p>
            We are a technology powerhouse combining services, AI automation, education, and product development.
            Our mission is to push the boundaries of what's possible with AI, IoT, and emerging technologies.
          </p>
        </motion.div>

        <motion.div
          className="scroll-indicator"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2, duration: 1 }}
          style={{
            opacity: 1 - scrollProgress * 3,
          }}
        >
          <div className="scroll-arrow"></div>
          <span>Scroll to explore</span>
        </motion.div>
      </div>
    </section>
  );
}
