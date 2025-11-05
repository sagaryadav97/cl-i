import { motion } from 'framer-motion';
import { type ReactNode } from 'react';

interface LiquidCardProps {
  children: ReactNode;
  delay?: number;
  index?: number;
  variant?: 'default' | 'glass' | 'glow';
}

export default function LiquidCard({ children, delay = 0, index = 0, variant = 'default' }: LiquidCardProps) {
  return (
    <motion.div
      className={`liquid-card variant-${variant}`}
      initial={{ opacity: 0, y: 60, rotateX: 45 }}
      whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
      viewport={{ once: false, amount: 0.3 }}
      transition={{
        delay: delay + index * 0.1,
        duration: 0.8,
        type: 'spring',
        stiffness: 80,
      }}
      whileHover={{
        scale: 1.03,
        y: -10,
        rotateY: 5,
        transition: { duration: 0.3 },
      }}
    >
      <div className="card-liquid-bg">
        <div className="liquid-layer layer-1"></div>
        <div className="liquid-layer layer-2"></div>
        <div className="liquid-layer layer-3"></div>
      </div>

      <div className="card-content">{children}</div>

      <div className="card-border-glow"></div>
      <div className="card-shine"></div>
    </motion.div>
  );
}
