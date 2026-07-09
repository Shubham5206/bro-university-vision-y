"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import TextReveal from "./TextReveal";
import MagneticButton from "./MagneticButton";

const programs = [
  {
    level: "Bachelor's",
    duration: "4 Years",
    focus: "B.Tech in Neuroscience and Technology",
    highlights: [
      "Brain Computer Interfaces",
      "Computational Neuroscience",
      "Neural Engineering",
      "Neuroinformatics",
    ],
  },
  {
    level: "Master's",
    duration: "2 Years",
    focus: "M.Tech in Applied Neuroscience",
    highlights: [
      "Advanced Neuroimaging",
      "AI in Neuroscience",
      "Neuropathic Pain Research",
      "Cognitive Computing",
    ],
  },
  {
    level: "PhD",
    duration: "3-5 Years",
    focus: "PhD in Neuroscience Research",
    highlights: [
      "Original Research",
      "Lab Leadership",
      "Industry Collaboration",
      "Global Publications",
    ],
  },
];

export default function Programs() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="programs" className="py-28 bg-bro-black text-white relative overflow-hidden" ref={ref}>
      {/* Animated grid */}
      <motion.div
        animate={{ opacity: [0.02, 0.04, 0.02] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        className="absolute inset-0"
        style={{
          backgroundImage: "linear-gradient(rgba(255,107,0,1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,107,0,1) 1px, transparent 1px)",
          backgroundSize: "60px 60px"
        }}
      />

      {/* Floating particles */}
      {[...Array(5)].map((_, i) => (
        <motion.div
          key={i}
          animate={{
            y: [0, -30, 0],
            x: [0, 10, 0],
            opacity: [0.2, 0.5, 0.2],
          }}
          transition={{ duration: 4 + i, repeat: Infinity, ease: "easeInOut", delay: i * 0.8 }}
          className="absolute w-1 h-1 bg-bro-orange rounded-full"
          style={{ top: `${20 + i * 15}%`, left: `${10 + i * 18}%` }}
        />
      ))}

      <div className="max-w-[1400px] mx-auto px-8 relative">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="mb-14"
        >
          <div className="flex items-center gap-3 mb-5">
            <motion.div
              initial={{ scaleX: 0 }}
              animate={isInView ? { scaleX: 1 } : {}}
              transition={{ delay: 0.2, duration: 0.5 }}
              className="w-8 h-[2px] bg-bro-orange origin-left"
            />
            <span className="text-bro-orange font-bold text-[11px] tracking-[0.3em] uppercase">
              School of Neuroscience
            </span>
          </div>
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
            <h2 className="text-4xl md:text-6xl lg:text-7xl font-black tracking-[-0.04em] leading-[0.88]">
              <TextReveal>Neuro</TextReveal>{" "}
              <span className="text-bro-orange"><TextReveal delay={0.15}>Programs</TextReveal></span>
            </h2>
            <motion.p
              initial={{ opacity: 0, filter: "blur(5px)" }}
              animate={isInView ? { opacity: 1, filter: "blur(0px)" } : {}}
              transition={{ delay: 0.4, duration: 0.6 }}
              className="text-sm text-white/30 font-medium max-w-sm lg:pb-2"
            >
              Pioneering programs at the intersection of brain science,
              technology, and artificial intelligence.
            </motion.p>
          </div>
        </motion.div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {programs.map((program, index) => (
            <motion.div
              key={program.level}
              initial={{ opacity: 0, y: 50, rotateX: -10 }}
              animate={isInView ? { opacity: 1, y: 0, rotateX: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.2 + index * 0.15, ease: [0.16, 1, 0.3, 1] }}
              whileHover={{ y: -5, transition: { duration: 0.2 } }}
              className="group relative bg-white/[0.03] border border-white/[0.06] rounded-xl overflow-hidden hover:border-bro-orange/30 hover:bg-white/[0.06] transition-all duration-300 cursor-default"
            >
              {/* Animated top bar */}
              <motion.div
                initial={{ scaleX: 0 }}
                whileHover={{ scaleX: 1 }}
                className="absolute top-0 left-0 right-0 h-[2px] bg-bro-orange origin-left"
              />

              {/* Glow on hover */}
              <div className="absolute inset-0 bg-gradient-to-b from-bro-orange/[0.03] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

              <div className="relative p-7">
                <div className="flex items-center justify-between mb-6">
                  <span className="text-[10px] font-bold tracking-[0.15em] uppercase bg-white/[0.05] text-white/40 px-3 py-1.5 rounded-full border border-white/[0.05]">
                    {program.duration}
                  </span>
                  <span className="text-[10px] font-bold tracking-[0.15em] text-bro-orange/30">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </div>

                <h3 className="text-2xl font-black text-bro-orange mb-1">
                  {program.level}
                </h3>
                <p className="text-xs font-semibold text-white/50 mb-6">{program.focus}</p>

                <ul className="space-y-2.5 mb-7">
                  {program.highlights.map((item, i) => (
                    <motion.li
                      key={item}
                      initial={{ opacity: 0, x: -10 }}
                      animate={isInView ? { opacity: 1, x: 0 } : {}}
                      transition={{ delay: 0.5 + index * 0.15 + i * 0.05 }}
                      className="flex items-center gap-2.5 text-white/40 text-sm font-medium"
                    >
                      <motion.div
                        animate={{ scale: [1, 1.3, 1] }}
                        transition={{ duration: 2, repeat: Infinity, delay: i * 0.3 }}
                        className="w-1.5 h-1.5 bg-bro-orange rounded-full shrink-0"
                      />
                      {item}
                    </motion.li>
                  ))}
                </ul>

                <MagneticButton
                  href="#interest-form"
                  className="block w-full text-center py-3 border border-white/10 text-white/60 font-bold text-sm rounded-lg hover:bg-bro-orange hover:text-white hover:border-bro-orange transition-all duration-300"
                >
                  Express Interest
                </MagneticButton>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
