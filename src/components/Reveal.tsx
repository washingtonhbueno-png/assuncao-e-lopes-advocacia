import React from 'react';
import {motion, useReducedMotion} from 'motion/react';

interface RevealProps {
  children: React.ReactNode;
  delay?: number;
  y?: number;
  className?: string;
}

export function Reveal({children, delay = 0, y = 18, className = ''}: RevealProps) {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{opacity: 0, y}}
      whileInView={{opacity: 1, y: 0}}
      viewport={{once: true, amount: 0.12}}
      transition={{
        duration: 0.52,
        delay,
        ease: [0.16, 1, 0.3, 1],
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function ChampagneRule({
  className = 'w-16',
  delay = 0.08,
}: {
  className?: string;
  delay?: number;
}) {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return <div className={`h-[2px] bg-[#C5A572] ${className}`} aria-hidden="true" />;
  }

  return (
    <motion.div
      initial={{scaleX: 0, opacity: 0.4}}
      whileInView={{scaleX: 1, opacity: 1}}
      viewport={{once: true, amount: 0.3}}
      transition={{duration: 0.5, delay, ease: [0.16, 1, 0.3, 1]}}
      style={{transformOrigin: 'left'}}
      className={`h-[2px] bg-[#C5A572] ${className}`}
      aria-hidden="true"
    />
  );
}
