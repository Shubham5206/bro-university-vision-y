"use client";

import { motion, useInView, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import TextReveal from "./TextReveal";

const differentiators = [
  {
    number: "01",
    title: "Research From Day One",
    description:
      "Students will not just study technology, they will build it. Hands on research from the first semester.",
    icon: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
      </svg>
    ),
  },
  {
    number: "02",
    title: "Future Focused Programs",
    description:
      "Designed around industries that will dominate the world economy. AI, neurotech, semiconductors, and beyond.",
    icon: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
      </svg>
    ),
  },
  {
    number: "03",
    title: "Innovation Ecosystem",
    description:
      "Labs, startups, patents, research, and global collaboration. Everything connected under one roof.",
    icon: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9" />
      </svg>
    ),
  },
  {
    number: "04",
    title: "Investor Ready Vision",
    description:
      "A scalable deep tech education ecosystem with global potential. Built for impact, designed for growth.",
    icon: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
  },
];

export default function WhyBro() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: containerRef, offset: ["start end", "end start"] });
  const rotateVal = useTransform(scrollYProgress, [0, 1], [0, 90]);

  return (
    <section id="why" className="py-28 bg-white relative overflow-hidden" ref={containerRef}>
      {/* Rotating shape */}
      <motion.div
        style={{ rotate: rotateVal }}
        className="absolute top-1/2 right-[-8%] -translate-y-1/2 w-[400px] h-[400px] border border-bro-orange/[0.04] rounded-[30px] pointer-events-none"
      />

      <div className="max-w-[1400px] mx-auto px-8 relative" ref={ref}>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="mb-12"
        >
          <div className="flex items-center gap-3 mb-5">
            <motion.div
              initial={{ scaleX: 0 }}
              animate={isInView ? { scaleX: 1 } : {}}
              transition={{ delay: 0.2, duration: 0.5 }}
              className="w-8 h-[2px] bg-bro-orange origin-left"
            />
            <span className="text-bro-orange font-bold text-[11px] tracking-[0.3em] uppercase">
              Why BRO
            </span>
          </div>
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
            <h2 className="text-4xl md:text-6xl lg:text-7xl font-black tracking-[-0.04em] leading-[0.88]">
              <TextReveal>Built for</TextReveal>{" "}
              <span className="text-bro-orange"><TextReveal delay={0.2}>Future</TextReveal></span>{" "}
              <TextReveal delay={0.3}>Leaders</TextReveal>
            </h2>
            <motion.p
              initial={{ opacity: 0, filter: "blur(5px)" }}
              animate={isInView ? { opacity: 1, filter: "blur(0px)" } : {}}
              transition={{ delay: 0.5, duration: 0.6 }}
              className="text-sm text-bro-black/40 font-medium max-w-xs lg:pb-2"
            >
              Four pillars that set BRO University apart from the rest.
            </motion.p>
          </div>
        </motion.div>

        {/* Cards - Bento box layout */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
          {differentiators.map((item, index) => {
            const spans = ["md:col-span-7", "md:col-span-5", "md:col-span-5", "md:col-span-7"];
            return (
              <motion.div
                key={item.number}
                initial={{ opacity: 0, y: 35, scale: 0.97 }}
                animate={isInView ? { opacity: 1, y: 0, scale: 1 } : {}}
                transition={{ duration: 0.6, delay: 0.15 + index * 0.1, ease: [0.16, 1, 0.3, 1] }}
                whileHover={{ y: -3, scale: 1.01, transition: { duration: 0.2 } }}
                className={`group relative rounded-xl border border-bro-black/[0.04] hover:border-bro-orange/30 transition-all duration-300 hover:shadow-[0_20px_60px_rgba(255,107,0,0.06)] overflow-hidden bg-white cursor-default ${spans[index]}`}
              >
                {/* Animated top bar */}
                <motion.div
                  initial={{ scaleX: 0 }}
                  whileHover={{ scaleX: 1 }}
                  className="absolute top-0 left-0 right-0 h-[2px] bg-bro-orange origin-left"
                />

                {/* Shine on hover */}
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-bro-orange/[0.02] to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700" />

                <div className="p-7 flex gap-5">
                  <motion.div
                    whileHover={{ rotate: 10 }}
                    className="w-10 h-10 rounded-lg bg-bro-orange/[0.06] flex items-center justify-center text-bro-orange shrink-0 group-hover:bg-bro-orange group-hover:text-white transition-all duration-300"
                  >
                    {item.icon}
                  </motion.div>

                  <div className="flex-1 min-w-0">
                    <h3 className="text-lg font-black mb-1.5 tracking-tight group-hover:text-bro-orange transition-colors duration-300">
                      {item.title}
                    </h3>
                    <p className="text-bro-black/40 text-sm leading-relaxed font-medium">
                      {item.description}
                    </p>
                  </div>

                  <span className="text-[3.5rem] font-black text-bro-black/[0.03] leading-none group-hover:text-bro-orange/[0.08] transition-colors duration-500 select-none shrink-0 -mt-2 -mr-1">
                    {item.number}
                  </span>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
