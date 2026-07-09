"use client";

import { motion, useInView, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import TextReveal from "./TextReveal";
import MagneticButton from "./MagneticButton";

export default function HeyBro() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: containerRef, offset: ["start end", "end start"] });
  const textX = useTransform(scrollYProgress, [0, 1], ["-8%", "8%"]);
  const scaleProgress = useTransform(scrollYProgress, [0, 0.5, 1], [0.95, 1, 0.95]);

  return (
    <section id="heybro" className="py-28 bg-bro-orange relative overflow-hidden" ref={containerRef}>
      {/* Moving background text */}
      <motion.div
        style={{ x: textX }}
        className="absolute top-1/2 -translate-y-1/2 pointer-events-none select-none whitespace-nowrap"
      >
        <span className="text-[14rem] md:text-[20rem] font-black text-white/[0.05] leading-none tracking-tighter">
          HEY BRO HEY BRO
        </span>
      </motion.div>

      {/* Animated particles */}
      {[...Array(8)].map((_, i) => (
        <motion.div
          key={i}
          animate={{
            y: [0, -20 - i * 5, 0],
            opacity: [0.1, 0.3, 0.1],
            scale: [1, 1.2, 1],
          }}
          transition={{ duration: 3 + i * 0.5, repeat: Infinity, ease: "easeInOut", delay: i * 0.4 }}
          className="absolute w-1.5 h-1.5 bg-white rounded-full"
          style={{ top: `${15 + i * 10}%`, left: `${5 + i * 12}%` }}
        />
      ))}

      {/* Geometric shapes */}
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
        className="absolute top-12 left-12 w-32 h-32 border border-white/[0.06] rounded-full"
      />
      <motion.div
        animate={{ rotate: -360 }}
        transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
        className="absolute bottom-12 right-12 w-20 h-20 border border-white/[0.04] rounded-full"
      />

      <motion.div
        style={{ scale: scaleProgress }}
        className="max-w-[1400px] mx-auto px-8 relative"
        ref={ref}
      >
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="text-center text-white"
        >
          <h2 className="text-4xl md:text-6xl lg:text-7xl font-black tracking-[-0.04em] leading-[0.85]">
            <TextReveal>More Than a University.</TextReveal>
            <br />
            <span className="relative inline-block mt-1">
              <TextReveal delay={0.3}>A Movement</TextReveal>
              <motion.div
                initial={{ scaleX: 0 }}
                animate={isInView ? { scaleX: 1 } : {}}
                transition={{ delay: 1, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                className="absolute -bottom-2 left-0 right-0 h-[3px] bg-white/30 origin-left rounded-full"
              />
            </span>
          </h2>
          
          <motion.p
            initial={{ opacity: 0, y: 20, filter: "blur(5px)" }}
            animate={isInView ? { opacity: 1, y: 0, filter: "blur(0px)" } : {}}
            transition={{ delay: 0.5, duration: 0.7 }}
            className="max-w-xl mx-auto mt-8 text-base text-white/60 leading-relaxed font-medium"
          >
            HEY BRO is a future innovation community for students, researchers,
            creators, and dreamers who want to shape the future of humanity
            through technology.
          </motion.p>

          {/* Stats */}
          <div className="inline-flex flex-col sm:flex-row items-center gap-3 mt-12">
            {[
              { value: "5+", label: "Research Domains" },
              { value: "3", label: "Schools Planned" },
              { value: "\u221E", label: "Possibilities" },
            ].map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 30, scale: 0.9 }}
                animate={isInView ? { opacity: 1, y: 0, scale: 1 } : {}}
                transition={{ delay: 0.4 + index * 0.12, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                whileHover={{ scale: 1.05, y: -3, transition: { duration: 0.2 } }}
                className="bg-white/[0.08] backdrop-blur-sm rounded-xl px-8 py-5 border border-white/[0.08] cursor-default"
              >
                <motion.span
                  animate={{ scale: [1, 1.02, 1] }}
                  transition={{ duration: 3, repeat: Infinity, delay: index * 0.5 }}
                  className="text-3xl md:text-4xl font-black block"
                >
                  {stat.value}
                </motion.span>
                <p className="mt-1 text-white/40 font-bold text-[10px] uppercase tracking-wider">
                  {stat.label}
                </p>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.8 }}
            className="mt-10"
          >
            <MagneticButton
              href="#interest-form"
              className="inline-flex items-center gap-2 px-8 py-3.5 bg-white text-bro-orange font-black text-sm rounded-full hover:bg-bro-black hover:text-white transition-all duration-300 shadow-[0_10px_40px_rgba(0,0,0,0.1)]"
            >
              Join HEY BRO
              <motion.svg
                animate={{ x: [0, 4, 0] }}
                transition={{ duration: 1.5, repeat: Infinity }}
                className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </motion.svg>
            </MagneticButton>
          </motion.div>
        </motion.div>
      </motion.div>
    </section>
  );
}
