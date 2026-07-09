"use client";

import { motion } from "framer-motion";

interface GlowingOrbProps {
  size?: number;
  color?: string;
  className?: string;
  delay?: number;
}

export default function GlowingOrb({ size = 200, color = "rgba(255,107,0,0.08)", className = "", delay = 0 }: GlowingOrbProps) {
  return (
    <motion.div
      animate={{
        scale: [1, 1.2, 1],
        opacity: [0.4, 0.8, 0.4],
      }}
      transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay }}
      className={`absolute rounded-full pointer-events-none ${className}`}
      style={{
        width: size,
        height: size,
        background: `radial-gradient(circle, ${color} 0%, transparent 70%)`,
      }}
    />
  );
}
