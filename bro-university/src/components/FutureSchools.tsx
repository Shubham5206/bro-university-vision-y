"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import TextReveal from "./TextReveal";
import ParticleField from "./ParticleField";

const futureSchools = [
  {
    name: "School of Artificial Intelligence",
    phase: "Phase 2",
    status: "Coming Soon",
    description:
      "Machine learning, deep learning, natural language processing, computer vision, and AI systems engineering.",
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
      </svg>
    ),
  },
  {
    name: "School of Semiconductor Sciences",
    phase: "Phase 3",
    status: "Coming Soon",
    description:
      "VLSI design, chip architecture, nanotechnology, quantum computing, and advanced materials science.",
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 3v2m6-2v2M9 19v2m6-2v2M5 9H3m2 6H3m18-6h-2m2 6h-2M7 19h10a2 2 0 002-2V7a2 2 0 00-2-2H7a2 2 0 00-2 2v10a2 2 0 002 2zM9 9h6v6H9V9z" />
      </svg>
    ),
  },
];

export default function FutureSchools() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section className="py-28 bg-bro-gray relative overflow-hidden" ref={ref}>
      <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-bro-orange/15 to-transparent" />

      {/* Particle field background */}
      <ParticleField color="10,10,10" count={25} speed={0.15} className="opacity-30" />

      {/* Animated concentric rings */}
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] border border-bro-black/[0.02] rounded-full pointer-events-none"
      />
      <motion.div
        animate={{ rotate: -360 }}
        transition={{ duration: 45, repeat: Infinity, ease: "linear" }}
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[350px] h-[350px] border border-bro-orange/[0.03] rounded-full pointer-events-none"
      />

      <div className="max-w-[1400px] mx-auto px-8 relative">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="text-center mb-12"
        >
          <div className="inline-flex items-center gap-3 mb-5">
            <motion.div
              initial={{ scaleX: 0 }}
              animate={isInView ? { scaleX: 1 } : {}}
              transition={{ delay: 0.2, duration: 0.4 }}
              className="w-6 h-[2px] bg-bro-orange origin-right"
            />
            <span className="text-bro-orange font-bold text-[11px] tracking-[0.3em] uppercase">
              The Roadmap
            </span>
            <motion.div
              initial={{ scaleX: 0 }}
              animate={isInView ? { scaleX: 1 } : {}}
              transition={{ delay: 0.2, duration: 0.4 }}
              className="w-6 h-[2px] bg-bro-orange origin-left"
            />
          </div>
          <h2 className="text-4xl md:text-6xl lg:text-7xl font-black tracking-[-0.04em] leading-[0.88]">
            <TextReveal>Future</TextReveal>{" "}
            <span className="text-bro-orange"><TextReveal delay={0.15}>Schools</TextReveal></span>
          </h2>
          <motion.p
            initial={{ opacity: 0, filter: "blur(5px)" }}
            animate={isInView ? { opacity: 1, filter: "blur(0px)" } : {}}
            transition={{ delay: 0.4, duration: 0.6 }}
            className="max-w-sm mx-auto mt-5 text-sm text-bro-black/40 font-medium"
          >
            BRO University is built to scale. New schools launch as the ecosystem grows.
          </motion.p>
        </motion.div>

        {/* School cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-3xl mx-auto">
          {futureSchools.map((school, index) => (
            <motion.div
              key={school.name}
              initial={{ opacity: 0, y: 40, rotateY: -5 }}
              animate={isInView ? { opacity: 1, y: 0, rotateY: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.2 + index * 0.15, ease: [0.16, 1, 0.3, 1] }}
              whileHover={{ y: -5, scale: 1.02, transition: { duration: 0.2 } }}
              className="group relative bg-white rounded-xl p-7 border border-bro-black/[0.04] hover:border-bro-orange/30 transition-all duration-300 hover:shadow-[0_20px_60px_rgba(255,107,0,0.06)] overflow-hidden cursor-default"
            >
              {/* Animated top bar */}
              <motion.div
                initial={{ scaleX: 0 }}
                whileHover={{ scaleX: 1 }}
                className="absolute top-0 left-0 right-0 h-[2px] bg-bro-orange origin-left"
              />

              {/* Background glow on hover */}
              <div className="absolute inset-0 bg-gradient-to-br from-bro-orange/[0.02] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

              {/* Icon and status */}
              <div className="flex items-center justify-between mb-5 relative">
                <motion.div
                  whileHover={{ rotate: 10, scale: 1.1 }}
                  className="w-10 h-10 rounded-lg bg-bro-orange/[0.06] flex items-center justify-center text-bro-orange group-hover:bg-bro-orange group-hover:text-white transition-all duration-300"
                >
                  {school.icon}
                </motion.div>
                <div className="flex items-center gap-1.5">
                  <motion.span
                    animate={{ scale: [1, 1.4, 1] }}
                    transition={{ duration: 2, repeat: Infinity }}
                    className="w-1.5 h-1.5 bg-bro-orange rounded-full"
                  />
                  <span className="text-[10px] font-bold text-bro-orange tracking-[0.1em] uppercase">
                    {school.status}
                  </span>
                </div>
              </div>

              <span className="text-[9px] font-bold text-bro-black/20 tracking-[0.2em] uppercase">
                {school.phase}
              </span>
              <h3 className="text-lg font-black mt-1 mb-3 tracking-tight group-hover:text-bro-orange transition-colors duration-300">
                {school.name}
              </h3>
              <p className="text-bro-black/35 text-sm leading-relaxed font-medium">
                {school.description}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Timeline - animated */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.6, duration: 0.6 }}
          className="mt-12 max-w-xl mx-auto"
        >
          <div className="bg-white rounded-xl p-6 border border-bro-black/[0.04] relative overflow-hidden">
            {/* Shine sweep */}
            <motion.div
              animate={{ x: ["-100%", "200%"] }}
              transition={{ duration: 6, repeat: Infinity, ease: "linear", repeatDelay: 4 }}
              className="absolute inset-y-0 w-24 bg-gradient-to-r from-transparent via-bro-orange/[0.03] to-transparent"
            />

            <p className="text-[9px] font-bold text-bro-black/20 tracking-[0.2em] uppercase text-center mb-5 relative">
              Launch Timeline
            </p>
            <div className="flex items-center justify-between relative">
              {/* Connection line */}
              <div className="absolute top-1/2 left-[12%] right-[12%] h-[2px] bg-bro-black/[0.04] -translate-y-1/2">
                <motion.div
                  initial={{ width: 0 }}
                  animate={isInView ? { width: "33%" } : {}}
                  transition={{ delay: 0.8, duration: 1, ease: [0.16, 1, 0.3, 1] }}
                  className="absolute top-0 left-0 h-full bg-bro-orange rounded-full"
                />
              </div>

              {[
                { label: "Neuroscience", status: "Active", active: true },
                { label: "AI", status: "2027", active: false },
                { label: "Semiconductor", status: "2028", active: false },
              ].map((phase, i) => (
                <motion.div
                  key={phase.label}
                  initial={{ scale: 0, opacity: 0 }}
                  animate={isInView ? { scale: 1, opacity: 1 } : {}}
                  transition={{ delay: 0.7 + i * 0.15, duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                  className="relative flex flex-col items-center gap-1.5 z-10"
                >
                  <motion.div
                    animate={phase.active ? { boxShadow: ["0 0 0px rgba(255,107,0,0.3)", "0 0 12px rgba(255,107,0,0.5)", "0 0 0px rgba(255,107,0,0.3)"] } : {}}
                    transition={{ duration: 2, repeat: Infinity }}
                    className={`w-4 h-4 rounded-full ${
                      phase.active
                        ? "bg-bro-orange"
                        : "border-2 border-bro-black/10 bg-white"
                    }`}
                  />
                  <span className="font-black text-xs">{phase.label}</span>
                  <span className={`text-[9px] font-bold uppercase ${
                    phase.active ? "text-bro-orange" : "text-bro-black/20"
                  }`}>
                    {phase.status}
                  </span>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
