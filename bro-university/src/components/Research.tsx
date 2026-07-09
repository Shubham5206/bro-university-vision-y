"use client";

import { motion, useInView, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import TextReveal from "./TextReveal";
import GlowingOrb from "./GlowingOrb";

const researchAreas = [
  {
    title: "AI Healthcare Systems",
    description: "Building intelligent systems that transform patient care and medical research.",
  },
  {
    title: "Neuro Information Systems",
    description: "Mapping the brain's data architecture to build better computing models.",
  },
  {
    title: "Neuropathic Pain Research",
    description: "Developing breakthrough treatments through neural signal analysis.",
  },
  {
    title: "Semiconductor Innovation",
    description: "Next generation chip design inspired by neural architectures.",
  },
  {
    title: "Human Machine Intelligence",
    description: "Creating seamless interfaces between human cognition and artificial systems.",
  },
];

export default function Research() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: containerRef, offset: ["start end", "end start"] });
  const lineHeight = useTransform(scrollYProgress, [0, 0.6], ["0%", "100%"]);

  return (
    <section id="research" className="py-28 bg-white relative overflow-hidden" ref={containerRef}>
      {/* Glowing orbs */}
      <GlowingOrb size={300} className="top-[10%] right-[-5%]" delay={0} />
      <GlowingOrb size={200} className="bottom-[10%] left-[-3%]" delay={2} />

      <div className="max-w-[1400px] mx-auto px-8 relative" ref={ref}>
        {/* Header */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="flex items-center gap-3 mb-5">
              <motion.div
                initial={{ scaleX: 0 }}
                animate={isInView ? { scaleX: 1 } : {}}
                transition={{ delay: 0.2, duration: 0.5 }}
                className="w-8 h-[2px] bg-bro-orange origin-left"
              />
              <span className="text-bro-orange font-bold text-[11px] tracking-[0.3em] uppercase">
                Research and Impact
              </span>
            </div>
            <h2 className="text-4xl md:text-6xl lg:text-7xl font-black tracking-[-0.04em] leading-[0.88]">
              <TextReveal>Solving Real</TextReveal>
              <br />
              <span className="text-bro-orange"><TextReveal delay={0.2}>Human</TextReveal></span>{" "}
              <TextReveal delay={0.3}>Problems</TextReveal>
            </h2>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 30, filter: "blur(5px)" }}
            animate={isInView ? { opacity: 1, y: 0, filter: "blur(0px)" } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="flex items-end"
          >
            <p className="text-sm text-bro-black/40 leading-relaxed font-medium max-w-sm">
              Technology should improve human life, not just industries. Our
              research focuses on breakthrough innovation that matters.
            </p>
          </motion.div>
        </div>

        {/* Research items with animated vertical line */}
        <div className="relative">
          {/* Scroll-linked vertical progress line */}
          <div className="absolute left-[39px] top-0 bottom-0 w-[2px] bg-bro-black/[0.03] hidden md:block">
            <motion.div
              style={{ height: lineHeight }}
              className="w-full bg-bro-orange/40 rounded-full origin-top"
            />
          </div>

          <div className="space-y-1">
            {researchAreas.map((area, index) => (
              <motion.div
                key={area.title}
                initial={{ opacity: 0, x: -20 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.2 + index * 0.1, ease: [0.16, 1, 0.3, 1] }}
                whileHover={{ x: 8, transition: { duration: 0.2 } }}
                className="group relative flex items-center gap-5 md:gap-8 p-5 rounded-lg border border-transparent hover:border-bro-black/[0.04] hover:bg-bro-gray/60 transition-all duration-300 cursor-default overflow-hidden"
              >
                {/* Animated left accent */}
                <div className="absolute left-0 top-2 bottom-2 w-[2px] bg-bro-orange rounded-full scale-y-0 group-hover:scale-y-100 transition-transform duration-300 origin-center" />

                {/* Number with pulse on view */}
                <motion.span
                  initial={{ scale: 0.8, opacity: 0 }}
                  animate={isInView ? { scale: 1, opacity: 1 } : {}}
                  transition={{ delay: 0.3 + index * 0.1, duration: 0.4 }}
                  className="text-2xl font-black text-bro-black/[0.06] group-hover:text-bro-orange/25 transition-colors duration-300 shrink-0 w-10 text-center"
                >
                  {String(index + 1).padStart(2, "0")}
                </motion.span>

                {/* Content */}
                <div className="flex-1 min-w-0">
                  <h3 className="text-base md:text-lg font-black group-hover:text-bro-orange transition-colors duration-300 tracking-tight">
                    {area.title}
                  </h3>
                  <p className="text-bro-black/30 text-sm font-medium mt-0.5 hidden md:block">
                    {area.description}
                  </p>
                </div>

                {/* Animated arrow */}
                <motion.div
                  initial={{ opacity: 0, x: 10 }}
                  whileHover={{ opacity: 1, x: 0 }}
                  className="shrink-0 w-8 h-8 rounded-full border border-bro-orange/20 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 bg-bro-orange/[0.04]"
                >
                  <motion.svg
                    animate={{ x: [0, 3, 0] }}
                    transition={{ duration: 1.5, repeat: Infinity }}
                    className="w-3.5 h-3.5 text-bro-orange" fill="none" viewBox="0 0 24 24" stroke="currentColor"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </motion.svg>
                </motion.div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
