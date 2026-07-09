"use client";

import { motion, useInView, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import TextReveal from "./TextReveal";

const focusAreas = [
  { num: "01", label: "AI and Machine Learning", desc: "Next generation intelligent systems" },
  { num: "02", label: "Neuroscience and Brain Technology", desc: "Decoding the human brain" },
  { num: "03", label: "Semiconductor and Chip Design", desc: "Building the hardware future" },
  { num: "04", label: "Neuroinformatics", desc: "Data meets neural science" },
  { num: "05", label: "Robotics and Future Computing", desc: "Machines that think and learn" },
  { num: "06", label: "Deep Tech Startups", desc: "From lab to market" },
];

export default function About() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: containerRef, offset: ["start end", "end start"] });
  const parallaxY = useTransform(scrollYProgress, [0, 1], [60, -60]);
  const bgRotate = useTransform(scrollYProgress, [0, 1], [0, 45]);

  return (
    <section id="about" className="relative py-28 bg-bro-gray overflow-hidden" ref={containerRef}>
      {/* Parallax background */}
      <motion.div
        style={{ y: parallaxY, rotate: bgRotate }}
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none select-none"
      >
        <span className="text-[18rem] md:text-[24rem] font-black text-bro-black/[0.015] leading-none tracking-tighter whitespace-nowrap">
          LEARN
        </span>
      </motion.div>

      {/* Animated decorative circles */}
      <motion.div
        animate={{ scale: [1, 1.1, 1], opacity: [0.04, 0.08, 0.04] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-20 right-20 w-64 h-64 border border-bro-orange rounded-full"
      />

      <div className="max-w-[1400px] mx-auto px-8 relative" ref={ref}>
        {/* Section header */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 mb-14">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          >
            <motion.div
              initial={{ width: 0 }}
              animate={isInView ? { width: "2rem" } : {}}
              transition={{ delay: 0.2, duration: 0.5 }}
              className="flex items-center gap-3 mb-5"
            >
              <div className="h-[2px] bg-bro-orange w-full" />
              <span className="text-bro-orange font-bold text-[11px] tracking-[0.3em] uppercase whitespace-nowrap">
                About
              </span>
            </motion.div>
            <h2 className="text-4xl md:text-6xl lg:text-7xl font-black tracking-[-0.04em] leading-[0.88]">
              <TextReveal>Education for the Next</TextReveal>
              <br />
              <span className="text-bro-orange">
                <TextReveal delay={0.3}>50 Years</TextReveal>
              </span>
            </h2>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 40, filter: "blur(5px)" }}
            animate={isInView ? { opacity: 1, y: 0, filter: "blur(0px)" } : {}}
            transition={{ duration: 0.8, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="flex items-end"
          >
            <p className="text-base text-bro-black/45 leading-[1.7] font-medium max-w-md">
              BRO University is being built to bridge the gap between education,
              research, startups, and real world innovation. We are creating an
              ecosystem where students work on the technologies that will define
              the next half century.
            </p>
          </motion.div>
        </div>

        {/* Focus Areas Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
          {focusAreas.map((area, index) => (
            <motion.div
              key={area.label}
              initial={{ opacity: 0, y: 30, scale: 0.95 }}
              animate={isInView ? { opacity: 1, y: 0, scale: 1 } : {}}
              transition={{ duration: 0.5, delay: 0.2 + index * 0.08, ease: [0.16, 1, 0.3, 1] }}
              whileHover={{ y: -4, transition: { duration: 0.2 } }}
              className="group relative bg-white p-5 pb-4 rounded-xl border border-bro-black/[0.04] hover:border-bro-orange/30 transition-all duration-300 hover:shadow-[0_16px_50px_rgba(255,107,0,0.08)] overflow-hidden cursor-default"
            >
              {/* Large number extreme top-right */}
              <span className="absolute -top-1 -right-1 text-[5rem] font-black text-bro-black/[0.04] leading-none group-hover:text-bro-orange/[0.1] transition-colors duration-500 select-none">
                {area.num}
              </span>

              {/* Hover shine */}
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/80 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700 ease-in-out" />

              <div className="relative">
                <h3 className="font-black text-[15px] mb-1 group-hover:text-bro-orange transition-colors duration-300 leading-tight pr-10">
                  {area.label}
                </h3>
                <p className="text-[12px] text-bro-black/35 font-medium">{area.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* USP Line */}
        <motion.div
          initial={{ opacity: 0, y: 20, scale: 0.98 }}
          animate={isInView ? { opacity: 1, y: 0, scale: 1 } : {}}
          transition={{ duration: 0.8, delay: 0.7 }}
          className="mt-12 flex justify-center"
        >
          <motion.div
            whileHover={{ scale: 1.02 }}
            className="relative bg-bro-black text-white rounded-full py-4 px-8 overflow-hidden inline-flex items-center gap-3"
          >
            <motion.div
              animate={{ x: ["-100%", "200%"] }}
              transition={{ duration: 5, repeat: Infinity, ease: "linear", repeatDelay: 3 }}
              className="absolute inset-y-0 w-32 bg-gradient-to-r from-transparent via-white/[0.03] to-transparent"
            />
            <div className="w-2 h-2 bg-bro-orange rounded-full shrink-0" />
            <p className="text-sm font-bold text-white/80 whitespace-nowrap">
              A scalable deep tech education ecosystem built around the world's fastest growing industries.
            </p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
