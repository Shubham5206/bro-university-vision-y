"use client";

import { motion, useInView, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import TextReveal from "./TextReveal";
import MagneticButton from "./MagneticButton";
import ParticleField from "./ParticleField";
import GlowingOrb from "./GlowingOrb";

export default function InvestorCTA() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: containerRef, offset: ["start end", "end start"] });
  const bgScale = useTransform(scrollYProgress, [0, 0.5, 1], [0.95, 1, 1.05]);

  return (
    <section className="py-28 bg-bro-black text-white relative overflow-hidden" ref={containerRef}>
      {/* Particle background */}
      <ParticleField color="255,107,0" count={30} speed={0.2} className="opacity-40" />

      {/* Glowing orbs */}
      <GlowingOrb size={400} color="rgba(255,107,0,0.04)" className="top-[-10%] right-[-10%]" delay={0} />
      <GlowingOrb size={300} color="rgba(255,107,0,0.03)" className="bottom-[-10%] left-[-5%]" delay={2} />

      {/* Animated rings */}
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 50, repeat: Infinity, ease: "linear" }}
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] border border-white/[0.015] rounded-full pointer-events-none"
      >
        <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 w-2 h-2 bg-bro-orange/30 rounded-full" />
      </motion.div>
      <motion.div
        animate={{ rotate: -360 }}
        transition={{ duration: 35, repeat: Infinity, ease: "linear" }}
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] border border-bro-orange/[0.03] rounded-full pointer-events-none"
      >
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2 w-1.5 h-1.5 bg-bro-orange/40 rounded-full" />
      </motion.div>

      <motion.div style={{ scale: bgScale }} className="max-w-[900px] mx-auto px-8 relative" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="text-center"
        >
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={isInView ? { scale: 1, opacity: 1 } : {}}
            transition={{ delay: 0.1, duration: 0.5 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-bro-orange/20 bg-bro-orange/[0.04] mb-6"
          >
            <motion.span
              animate={{ scale: [1, 1.4, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="w-1.5 h-1.5 bg-bro-orange rounded-full"
            />
            <span className="text-bro-orange font-bold text-[10px] tracking-[0.15em] uppercase">
              For Investors
            </span>
          </motion.div>

          <h2 className="text-4xl md:text-6xl lg:text-7xl font-black tracking-[-0.04em] leading-[0.85]">
            <TextReveal>The Future Will</TextReveal>
            <br />
            <TextReveal delay={0.2}>Belong to</TextReveal>{" "}
            <span className="text-bro-orange"><TextReveal delay={0.35}>Innovators</TextReveal></span>
          </h2>
          
          <motion.p
            initial={{ opacity: 0, filter: "blur(5px)" }}
            animate={isInView ? { opacity: 1, filter: "blur(0px)" } : {}}
            transition={{ delay: 0.5, duration: 0.7 }}
            className="max-w-xl mx-auto mt-8 text-sm md:text-base text-white/30 leading-relaxed font-medium"
          >
            BRO University is building a next generation ecosystem where
            education meets intelligence, research, and future technology.
          </motion.p>

          {/* Metrics with animated entrance */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mt-12">
            {[
              { value: "$2T+", label: "AI Market 2030" },
              { value: "3", label: "Schools" },
              { value: "1200+", label: "Interest" },
              { value: "P1", label: "Launch Ready" },
            ].map((metric, index) => (
              <motion.div
                key={metric.label}
                initial={{ opacity: 0, y: 25, scale: 0.9 }}
                animate={isInView ? { opacity: 1, y: 0, scale: 1 } : {}}
                transition={{ delay: 0.3 + index * 0.1, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                whileHover={{ scale: 1.05, y: -3, transition: { duration: 0.2 } }}
                className="bg-white/[0.03] border border-white/[0.05] rounded-lg p-4 hover:border-bro-orange/15 transition-all duration-300 cursor-default group"
              >
                <motion.span
                  animate={{ scale: [1, 1.03, 1] }}
                  transition={{ duration: 3, repeat: Infinity, delay: index * 0.5 }}
                  className="text-xl md:text-2xl font-black text-bro-orange block"
                >
                  {metric.value}
                </motion.span>
                <p className="text-white/20 text-[9px] font-bold mt-1 uppercase tracking-wider">
                  {metric.label}
                </p>
              </motion.div>
            ))}
          </div>

          {/* Statement with animated border */}
          <motion.div
            initial={{ opacity: 0, scaleX: 0.8 }}
            animate={isInView ? { opacity: 1, scaleX: 1 } : {}}
            transition={{ delay: 0.7, duration: 0.6 }}
            className="mt-12 py-6 border-t border-b border-white/[0.04] relative"
          >
            <motion.div
              animate={{ x: ["-100%", "100%"] }}
              transition={{ duration: 4, repeat: Infinity, ease: "linear", repeatDelay: 2 }}
              className="absolute top-0 h-[1px] w-32 bg-gradient-to-r from-transparent via-bro-orange/40 to-transparent"
            />
            <p className="text-xl md:text-2xl font-black text-bro-orange tracking-tight">
              HEY BRO, THE FUTURE STARTS HERE.
            </p>
          </motion.div>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.9 }}
            className="flex flex-col sm:flex-row gap-3 justify-center mt-8"
          >
            <MagneticButton
              href="#interest-form"
              className="px-8 py-3.5 bg-bro-orange text-white font-black text-sm rounded-full hover:bg-bro-orange-light transition-all duration-300 shadow-[0_6px_24px_rgba(255,107,0,0.25)]"
            >
              Become an Early Supporter
            </MagneticButton>
            <MagneticButton
              href="#contact"
              className="px-8 py-3.5 border border-white/10 text-white font-black text-sm rounded-full hover:border-bro-orange hover:text-bro-orange transition-all duration-300"
            >
              Partner With Us
            </MagneticButton>
          </motion.div>
        </motion.div>
      </motion.div>
    </section>
  );
}
