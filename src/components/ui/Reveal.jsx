"use client";

import { ReactLenis } from "lenis/react";
import { MotionConfig, motion, useScroll, useSpring } from "motion/react";

export function SmoothScroll({ children }) {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 25 });

  return (
    <ReactLenis root options={{ anchors: { offset: -72 }, lerp: 0.09 }}>
      <MotionConfig reducedMotion="user">
        <motion.div style={{ scaleX }} className="fixed inset-x-0 top-0 z-30 h-1 origin-left bg-linear-to-r from-aqua to-gold" />
        <div className="overflow-x-clip">{children}</div>
      </MotionConfig>
    </ReactLenis>
  );
}

export default function Reveal({ children, delay = 0, x = 0, className }) {
  return (
    <motion.div className={className} initial={{ opacity: 0, x, y: x ? 0 : 48 }} whileInView={{ opacity: 1, x: 0, y: 0 }} viewport={{ once: true, margin: "-60px" }} transition={{ duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] }}>
      {children}
    </motion.div>
  );
}
