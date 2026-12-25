'use client';

import { useRef } from 'react';
import { motion, useScroll, useTransform, useSpring } from 'framer-motion';

export default function HeroEmblem({
  src = '/hero.png',
  alt = 'Political Campaign Image',
}) {
  const wrapRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: wrapRef,
    offset: ['start 20%', 'end start'],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 24,
    mass: 0.4,
  });

  const y = useTransform(smoothProgress, [0, 1], [0, 110]);
  const rotateY = useTransform(smoothProgress, [0, 1], [0, 18]);
  const scale = useTransform(smoothProgress, [0, 1], [1, 1.08]);

  return (
    <div
      ref={wrapRef}
      className="hero-static-card"
      style={{ perspective: '1000px' }}
    >
      <motion.div
        animate={{ y: [0, -8, 0] }}
        transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
        style={{ width: '100%' }}
      >
        <motion.img
          src={src}
          alt={alt}
          style={{
            y,
            rotateY,
            scale,
            width: '100%',
            height: 'auto',
            display: 'block',
            objectFit: 'contain',
            willChange: 'transform',
            transformStyle: 'preserve-3d',
          }}
        />
      </motion.div>
    </div>
  );


}