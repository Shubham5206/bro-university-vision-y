"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import NeuralBackground from "./NeuralBackground";
import MagneticButton from "./MagneticButton";

export default function Hero() {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: containerRef, offset: ["start start", "end start"] });
  const heroOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);
  const heroScale = useTransform(scrollYProgress, [0, 0.8], [1, 0.95]);
  const heroY = useTransform(scrollYProgress, [0, 0.8], [0, 100]);
  const orbitalRotate = useTransform(scrollYProgress, [0, 1], [0, 180]);

  return (
    <section
      id="hero"
      ref={containerRef}
      className="relative min-h-screen flex items-center overflow-hidden bg-white"
    >
      <NeuralBackground />

      {/* Animated geometric decorations */}
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
        className="absolute top-24 right-[12%] w-48 h-48 border border-bro-orange/[0.1] rounded-full"
      />
      <motion.div
        animate={{ rotate: -360 }}
        transition={{ duration: 45, repeat: Infinity, ease: "linear" }}
        className="absolute bottom-[20%] left-[6%] w-36 h-36 border border-bro-orange/[0.06] rounded-full"
      />
      <motion.div
        animate={{ scale: [1, 1.4, 1], opacity: [0.3, 0.7, 0.3] }}
        transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-[30%] left-[15%] w-2 h-2 bg-bro-orange rounded-full"
      />
      <motion.div
        animate={{ scale: [1, 1.5, 1], opacity: [0.2, 0.6, 0.2] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 1 }}
        className="absolute bottom-[40%] right-[8%] w-1.5 h-1.5 bg-bro-orange rounded-full"
      />

      {/* Parallax content */}
      <motion.div
        style={{ opacity: heroOpacity, scale: heroScale, y: heroY }}
        className="relative z-10 w-full max-w-[1400px] mx-auto px-8 pt-28 pb-20"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center min-h-[75vh]">
          
          {/* Left content */}
          <div className="lg:col-span-7 text-left">
            {/* Badge with typing effect */}
            <motion.div
              initial={{ opacity: 0, x: -30, filter: "blur(10px)" }}
              animate={{ opacity: 1, x: 0, filter: "blur(0px)" }}
              transition={{ delay: 0.3, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-bro-orange/20 bg-bro-orange/[0.03] mb-8"
            >
              <motion.span
                animate={{ scale: [1, 1.4, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="w-1.5 h-1.5 bg-bro-orange rounded-full"
              />
              <span className="text-bro-orange font-bold text-[10px] tracking-[0.15em] uppercase">
                Now Accepting Early Interest
              </span>
            </motion.div>

            {/* Main Headline with stagger */}
            <div>
              <motion.h1
                className="text-6xl md:text-8xl lg:text-[8.5rem] font-black leading-none tracking-[-0.04em]"
              >
                <span className="block overflow-visible">
                  <motion.span
                    initial={{ y: "110%"}}
                    animate={{ y: 0 }}
                    transition={{ delay: 0.4, duration: 1, ease: [0.16, 1, 0.3, 1] }}
                    className="block"
                  >
                    BRO
                  </motion.span>
                </span>
                <span className="block overflow-visible">
                  <motion.span
                    initial={{ y: "110%" }}
                    animate={{ y: 0 }}
                    transition={{ delay: 0.55, duration: 1, ease: [0.16, 1, 0.3, 1] }}
                    className="block text-bro-orange"
                  >
                    UNIVERSITY
                  </motion.span>
                </span>
              </motion.h1>
            </div>

            {/* Tagline with line draw */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.9, duration: 0.7 }}
              className="mt-8 flex items-center gap-4"
            >
              <motion.div
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ delay: 1.1, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                className="w-12 h-[3px] bg-bro-orange rounded-full origin-left"
              />
              <p className="text-xl md:text-2xl lg:text-3xl font-black tracking-tight">
                Race Up Your Brain<span className="text-bro-orange">.</span>
              </p>
            </motion.div>

            {/* Description with blur-in */}
            <motion.p
              initial={{ opacity: 0, y: 20, filter: "blur(8px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              transition={{ delay: 1.1, duration: 0.8 }}
              className="max-w-xl mt-8 text-base md:text-lg text-bro-black/50 leading-relaxed font-medium"
            >
              India's next generation deep tech university focused on Artificial
              Intelligence, Neuroscience, Semiconductors, Nanotechnology, and
              Future Innovation.
            </motion.p>

            {/* CTAs with magnetic effect */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.3, duration: 0.7 }}
              className="flex flex-wrap gap-4 mt-10"
            >
              <MagneticButton
                href="#interest-form"
                className="px-8 py-4 bg-bro-orange text-white font-black text-sm tracking-wide rounded-full hover:bg-bro-orange-dark transition-all duration-300 shadow-[0_8px_30px_rgba(255,107,0,0.25)] hover:shadow-[0_15px_50px_rgba(255,107,0,0.35)]"
              >
                Join Early Access
              </MagneticButton>
              <MagneticButton
                href="#about"
                className="px-8 py-4 bg-bro-black text-white font-black text-sm tracking-wide rounded-full hover:bg-bro-gray-dark transition-all duration-300"
              >
                Explore Vision
              </MagneticButton>
            </motion.div>

            {/* Stats with count-up */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.5, duration: 0.7 }}
              className="flex items-center gap-8 mt-14 pt-8 border-t border-bro-black/[0.05] mb-16"
            >
              {[
                { value: "3", label: "Schools" },
                { value: "5+", label: "Research Areas" },
                { value: "1200+", label: "Early Interest" },
              ].map((stat, i) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 1.7 + i * 0.1, duration: 0.5 }}
                >
                  <span className="text-2xl md:text-3xl font-black text-bro-orange">
                    {stat.value}
                  </span>
                  <p className="text-[11px] font-bold text-bro-black/30 uppercase tracking-wider mt-1">
                    {stat.label}
                  </p>
                </motion.div>
              ))}
            </motion.div>
          </div>

          {/* Right side - Orbital Visual */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8, rotate: -10 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ delay: 0.8, duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 relative hidden lg:flex items-center justify-center"
          >
            <div className="relative w-full aspect-square max-w-[460px]">
              {/* Outer ring */}
              <motion.div
                style={{ rotate: orbitalRotate }}
                className="absolute inset-0 border-2 border-bro-orange/10 rounded-full"
              >
                <motion.div
                  animate={{ scale: [1, 1.3, 1] }}
                  transition={{ duration: 2, repeat: Infinity }}
                  className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 w-3 h-3 bg-bro-orange rounded-full shadow-lg shadow-bro-orange/40"
                />
              </motion.div>
              
              {/* Middle ring */}
              <motion.div
                animate={{ rotate: -360 }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                className="absolute inset-10 border border-bro-black/[0.04] rounded-full"
              >
                <motion.div
                  animate={{ scale: [1, 1.5, 1] }}
                  transition={{ duration: 3, repeat: Infinity, delay: 0.5 }}
                  className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2 w-2 h-2 bg-bro-orange/60 rounded-full"
                />
              </motion.div>

              {/* Inner ring */}
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
                className="absolute inset-20 border border-bro-orange/[0.08] rounded-full"
              >
                <div className="absolute top-1/2 right-0 translate-x-1/2 -translate-y-1/2 w-2 h-2 bg-bro-orange/40 rounded-full" />
              </motion.div>

              {/* Center pulsing core */}
              <div className="absolute inset-0 flex items-center justify-center">
                <motion.div
                  animate={{ scale: [1, 1.05, 1], boxShadow: ["0 0 20px rgba(255,107,0,0.1)", "0 0 40px rgba(255,107,0,0.2)", "0 0 20px rgba(255,107,0,0.1)"] }}
                  transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                  className="w-28 h-28 bg-bro-orange/[0.06] rounded-full flex items-center justify-center"
                >
                  <motion.div
                    animate={{ scale: [1, 1.1, 1] }}
                    transition={{ duration: 2, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
                    className="w-16 h-16 bg-bro-orange/[0.12] rounded-full flex items-center justify-center"
                  >
                    <motion.div
                      animate={{ scale: [1, 1.2, 1] }}
                      transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
                      className="w-6 h-6 bg-bro-orange rounded-full shadow-lg shadow-bro-orange/50"
                    />
                  </motion.div>
                </motion.div>
                <div className="absolute mt-40 text-center">
                  <p className="text-[11px] font-bold text-bro-black/30 uppercase tracking-[0.2em]">
                    Neuroscience
                  </p>
                  <p className="text-[9px] font-bold text-bro-orange/60 uppercase tracking-[0.15em] mt-0.5">
                    Phase 1 Active
                  </p>
                </div>
              </div>

              {/* Floating labels with hover parallax */}
              <motion.div
                animate={{ y: [0, -8, 0], x: [0, 3, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                className="absolute top-[12%] right-[2%] bg-white border border-bro-black/[0.05] rounded-lg px-3 py-2 shadow-sm backdrop-blur-sm"
              >
                <span className="text-[10px] font-bold text-bro-black/50 block">AI School</span>
                <span className="text-[9px] font-bold text-bro-orange">Coming Soon</span>
              </motion.div>

              <motion.div
                animate={{ y: [0, 8, 0], x: [0, -3, 0] }}
                transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 1.5 }}
                className="absolute bottom-[12%] left-[-2%] bg-white border border-bro-black/[0.05] rounded-lg px-3 py-2 shadow-sm backdrop-blur-sm"
              >
                <span className="text-[10px] font-bold text-bro-black/50 block">Semiconductor</span>
                <span className="text-[9px] font-bold text-bro-orange">Coming Soon</span>
              </motion.div>

              <motion.div
                animate={{ y: [0, -6, 0], x: [0, -4, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 0.8 }}
                className="absolute top-[42%] left-[5%] bg-bro-orange text-white rounded-lg px-3 py-2 shadow-lg shadow-bro-orange/20"
              >
                <span className="text-[10px] font-bold block">Research Driven</span>
                <span className="text-[9px] font-bold text-white/70">From Day One</span>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </motion.div>

      {/* Bottom marquee */}
      <div className="absolute bottom-0 left-0 right-0 overflow-hidden border-t border-bro-black/[0.04] bg-white/80 backdrop-blur-sm z-20">
        <div className="animate-marquee flex whitespace-nowrap py-2.5">
          {Array.from({ length: 8 }).map((_, i) => (
            <span key={i} className="text-[10px] font-bold tracking-[0.15em] text-bro-black/15 uppercase mx-6">
              Neuroscience <span className="text-bro-orange/30 mx-2">/</span> Artificial Intelligence <span className="text-bro-orange/30 mx-2">/</span> Semiconductors <span className="text-bro-orange/30 mx-2">/</span> Deep Tech <span className="text-bro-orange/30 mx-2">/</span> Innovation <span className="text-bro-orange/30 mx-2">/</span> Research
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
