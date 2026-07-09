"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

const navLinks = [
  { label: "Home", href: "#hero" },
  { label: "About", href: "#about" },
  { label: "Programs", href: "#programs" },
  { label: "Research", href: "#research" },
  { label: "HEY BRO", href: "#heybro" },
  { label: "Contact", href: "#contact" },
];

const schools = [
  { label: "Neuroscience", active: true },
  { label: "AI", active: false },
  { label: "Semiconductor", active: false },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-white/90 backdrop-blur-xl shadow-[0_1px_0_rgba(0,0,0,0.05)]"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-[1400px] mx-auto px-8 py-5 flex items-center justify-between">
        {/* Logo */}
        <a href="#hero" className="flex items-center gap-3 group">
          <div className="relative">
            <div className="w-10 h-10 bg-bro-orange rounded-[10px] flex items-center justify-center group-hover:rotate-6 transition-transform duration-300">
              <span className="text-white font-black text-lg">B</span>
            </div>
            <div className="absolute -inset-1 bg-bro-orange/20 rounded-[12px] opacity-0 group-hover:opacity-100 transition-opacity duration-300 -z-10" />
          </div>
          <div className="flex flex-col">
            <span className="font-black text-lg tracking-tight leading-none">
              BRO<span className="text-bro-orange">.</span>
            </span>
            <span className="text-[9px] font-bold tracking-[0.2em] text-bro-black/40 uppercase">
              University
            </span>
          </div>
        </a>

        {/* Desktop Nav */}
        <div className="hidden lg:flex items-center gap-1">
          {navLinks.map((link, i) => (
            <motion.a
              key={link.label}
              href={link.href}
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 + i * 0.05, duration: 0.4 }}
              whileHover={{ y: -2 }}
              className="relative text-[13px] font-semibold text-bro-black/70 hover:text-bro-black px-4 py-2 rounded-full hover:bg-bro-black/[0.03] transition-all duration-200"
            >
              {link.label}
            </motion.a>
          ))}
        </div>

        {/* Schools pills */}
        <div className="hidden lg:flex items-center gap-2">
          {schools.map((school, i) => (
            <motion.span
              key={school.label}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.8 + i * 0.08, duration: 0.4 }}
              className={`text-[11px] font-bold px-3 py-1.5 rounded-full transition-all ${
                school.active
                  ? "bg-bro-orange text-white shadow-sm shadow-bro-orange/20"
                  : "bg-bro-black/[0.04] text-bro-black/40"
              }`}
            >
              {school.label}
              {!school.active && (
                <span className="ml-1 opacity-50">Soon</span>
              )}
            </motion.span>
          ))}
        </div>

        {/* Mobile toggle */}
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="lg:hidden flex flex-col gap-[5px] p-2 rounded-lg hover:bg-bro-black/5 transition-colors"
          aria-label="Toggle menu"
        >
          <motion.span
            animate={mobileOpen ? { rotate: 45, y: 7 } : { rotate: 0, y: 0 }}
            className="w-5 h-[2px] bg-bro-black block origin-center"
          />
          <motion.span
            animate={mobileOpen ? { opacity: 0, scaleX: 0 } : { opacity: 1, scaleX: 1 }}
            className="w-5 h-[2px] bg-bro-black block"
          />
          <motion.span
            animate={mobileOpen ? { rotate: -45, y: -7 } : { rotate: 0, y: 0 }}
            className="w-5 h-[2px] bg-bro-black block origin-center"
          />
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="lg:hidden bg-white/95 backdrop-blur-xl border-t border-bro-black/5"
          >
            <div className="px-8 py-8 flex flex-col gap-2">
              {navLinks.map((link, i) => (
                <motion.a
                  key={link.label}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05 }}
                  className="text-2xl font-black text-bro-black hover:text-bro-orange transition-colors py-2"
                >
                  {link.label}
                </motion.a>
              ))}
              <div className="flex gap-2 pt-6 mt-4 border-t border-bro-black/5">
                {schools.map((school) => (
                  <span
                    key={school.label}
                    className={`text-xs font-bold px-3 py-1.5 rounded-full ${
                      school.active
                        ? "bg-bro-orange text-white"
                        : "bg-bro-black/5 text-bro-black/40"
                    }`}
                  >
                    {school.label}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}
