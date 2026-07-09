"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useState, useEffect } from "react";
import TextReveal from "./TextReveal";
import CountUp from "./CountUp";

const programOptions = [
  "B.Tech Neuroscience and Technology",
  "M.Tech Applied Neuroscience",
  "PhD Neuroscience Research",
  "AI School (Coming Soon)",
  "Semiconductor School (Coming Soon)",
];

export default function InterestForm() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [count, setCount] = useState(1247);
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    program: "",
  });

  useEffect(() => {
    const interval = setInterval(() => {
      setCount((prev) => prev + Math.floor(Math.random() * 2));
    }, 8000);
    return () => clearInterval(interval);
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setCount((prev) => prev + 1);
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 5000);
    setFormData({ name: "", email: "", phone: "", program: "" });
  };

  return (
    <section id="interest-form" className="py-28 bg-white relative overflow-hidden" ref={ref}>
      {/* Floating decorative */}
      <motion.div
        animate={{ y: [0, -15, 0], rotate: [0, 5, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-20 right-[10%] w-20 h-20 border border-bro-orange/[0.06] rounded-full"
      />

      <div className="max-w-[1400px] mx-auto px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left: Counter */}
          <motion.div
            initial={{ opacity: 0, x: -40, filter: "blur(5px)" }}
            animate={isInView ? { opacity: 1, x: 0, filter: "blur(0px)" } : {}}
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
                Student Interest
              </span>
            </div>
            <h2 className="text-4xl md:text-5xl font-black tracking-[-0.03em] leading-[0.9]">
              <TextReveal>Join the</TextReveal>{" "}
              <span className="text-bro-orange"><TextReveal delay={0.15}>Movement</TextReveal></span>
            </h2>

            {/* Live Counter */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ delay: 0.4, duration: 0.6 }}
              whileHover={{ scale: 1.02, transition: { duration: 0.2 } }}
              className="mt-8 bg-bro-black rounded-xl p-7 inline-block relative overflow-hidden"
            >
              {/* Animated grid inside */}
              <motion.div
                animate={{ opacity: [0.02, 0.05, 0.02] }}
                transition={{ duration: 3, repeat: Infinity }}
                className="absolute inset-0"
                style={{
                  backgroundImage: "linear-gradient(rgba(255,107,0,1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,107,0,1) 1px, transparent 1px)",
                  backgroundSize: "30px 30px"
                }}
              />
              {/* Shine sweep */}
              <motion.div
                animate={{ x: ["-100%", "200%"] }}
                transition={{ duration: 4, repeat: Infinity, ease: "linear", repeatDelay: 2 }}
                className="absolute inset-y-0 w-20 bg-gradient-to-r from-transparent via-white/[0.03] to-transparent"
              />
              <div className="relative">
                <p className="text-white/35 text-[10px] font-bold uppercase tracking-[0.2em] mb-2">
                  Students Interested
                </p>
                <div className="flex items-baseline gap-2">
                  <motion.span
                    key={count}
                    initial={{ opacity: 0, y: 8, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    className="text-5xl md:text-6xl font-black text-bro-orange tracking-tight"
                  >
                    {count.toLocaleString()}
                  </motion.span>
                  <motion.span
                    animate={{ opacity: [0.2, 0.5, 0.2] }}
                    transition={{ duration: 2, repeat: Infinity }}
                    className="text-white/20 text-xl font-black"
                  >
                    +
                  </motion.span>
                </div>
                <div className="flex items-center gap-2 mt-3">
                  <motion.span
                    animate={{ scale: [1, 1.4, 1] }}
                    transition={{ duration: 2, repeat: Infinity }}
                    className="w-1.5 h-1.5 bg-green-400 rounded-full"
                  />
                  <span className="text-white/30 text-[10px] font-semibold">Live</span>
                </div>
              </div>
            </motion.div>

            <motion.p
              initial={{ opacity: 0 }}
              animate={isInView ? { opacity: 1 } : {}}
              transition={{ delay: 0.6 }}
              className="mt-6 text-bro-black/35 text-sm font-medium max-w-sm leading-relaxed"
            >
              Every sign up strengthens our case to investors and brings BRO
              University one step closer to reality.
            </motion.p>
          </motion.div>

          {/* Right: Form */}
          <motion.div
            initial={{ opacity: 0, x: 40, filter: "blur(5px)" }}
            animate={isInView ? { opacity: 1, x: 0, filter: "blur(0px)" } : {}}
            transition={{ duration: 0.8, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
          >
            {submitted ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.9, rotateX: -10 }}
                animate={{ opacity: 1, scale: 1, rotateX: 0 }}
                className="bg-bro-gray rounded-xl p-10 text-center border border-bro-black/[0.03]"
              >
                <motion.div
                  animate={{ scale: [1, 1.1, 1], rotate: [0, 5, -5, 0] }}
                  transition={{ duration: 0.5 }}
                  className="w-12 h-12 bg-bro-orange/10 rounded-full flex items-center justify-center mx-auto mb-4"
                >
                  <svg className="w-6 h-6 text-bro-orange" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                  </svg>
                </motion.div>
                <h3 className="text-xl font-black">You are in!</h3>
                <p className="text-bro-black/40 mt-1 text-sm font-medium">
                  Welcome to the BRO University community.
                </p>
              </motion.div>
            ) : (
              <motion.form
                onSubmit={handleSubmit}
                className="bg-bro-gray rounded-xl p-7 md:p-9 space-y-4 border border-bro-black/[0.03] relative overflow-hidden"
              >
                {/* Form shine */}
                <motion.div
                  animate={{ x: ["-100%", "200%"] }}
                  transition={{ duration: 6, repeat: Infinity, ease: "linear", repeatDelay: 4 }}
                  className="absolute inset-y-0 w-32 bg-gradient-to-r from-transparent via-white/40 to-transparent pointer-events-none"
                />

                <div className="relative mb-4">
                  <h3 className="text-xl font-black">Express Interest</h3>
                  <p className="text-bro-black/35 text-xs mt-1 font-medium">
                    No commitment. Your interest helps build the future.
                  </p>
                </div>

                {[
                  { id: "name", label: "Full Name", type: "text", placeholder: "Your full name", required: true },
                  { id: "email", label: "Email", type: "email", placeholder: "your@email.com", required: true },
                  { id: "phone", label: "Phone", type: "tel", placeholder: "+91 XXXXX XXXXX", required: false },
                ].map((field, i) => (
                  <motion.div
                    key={field.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ delay: 0.3 + i * 0.08 }}
                    className="relative"
                  >
                    <label htmlFor={field.id} className="block text-[10px] font-bold mb-1.5 tracking-wider uppercase text-bro-black/45">
                      {field.label}
                    </label>
                    <input
                      id={field.id}
                      type={field.type}
                      required={field.required}
                      value={formData[field.id as keyof typeof formData]}
                      onChange={(e) => setFormData({ ...formData, [field.id]: e.target.value })}
                      className="w-full px-4 py-3 rounded-lg border border-bro-black/[0.06] focus:border-bro-orange focus:outline-none focus:ring-2 focus:ring-bro-orange/10 transition-all bg-white font-medium text-sm"
                      placeholder={field.placeholder}
                    />
                  </motion.div>
                ))}

                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: 0.54 }}
                  className="relative"
                >
                  <label htmlFor="program" className="block text-[10px] font-bold mb-1.5 tracking-wider uppercase text-bro-black/45">
                    Program of Interest
                  </label>
                  <select
                    id="program"
                    required
                    value={formData.program}
                    onChange={(e) => setFormData({ ...formData, program: e.target.value })}
                    className="w-full px-4 py-3 rounded-lg border border-bro-black/[0.06] focus:border-bro-orange focus:outline-none focus:ring-2 focus:ring-bro-orange/10 transition-all bg-white font-medium text-sm"
                  >
                    <option value="">Select a program</option>
                    {programOptions.map((opt) => (
                      <option key={opt} value={opt}>{opt}</option>
                    ))}
                  </select>
                </motion.div>

                <motion.button
                  type="submit"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full py-3.5 bg-bro-orange text-white font-black text-sm rounded-lg hover:bg-bro-orange-dark transition-all duration-300 shadow-[0_6px_20px_rgba(255,107,0,0.2)] mt-2 relative overflow-hidden"
                >
                  <motion.div
                    animate={{ x: ["-100%", "200%"] }}
                    transition={{ duration: 3, repeat: Infinity, ease: "linear", repeatDelay: 2 }}
                    className="absolute inset-y-0 w-16 bg-gradient-to-r from-transparent via-white/20 to-transparent"
                  />
                  <span className="relative">Count Me In</span>
                </motion.button>
              </motion.form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
