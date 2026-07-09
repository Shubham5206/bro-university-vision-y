"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

export default function Footer() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  return (
    <footer id="contact" className="bg-bro-black text-white pt-20 pb-6 relative" ref={ref}>
      <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-bro-orange/15 to-transparent" />

      <div className="max-w-[1400px] mx-auto px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="grid grid-cols-1 md:grid-cols-4 gap-10 pb-12 border-b border-white/[0.04]"
        >
          {/* Brand */}
          <div className="md:col-span-2">
            <div className="flex items-center gap-2.5 mb-5">
              <div className="w-9 h-9 bg-bro-orange rounded-lg flex items-center justify-center">
                <span className="text-white font-black text-base">B</span>
              </div>
              <div>
                <span className="font-black text-base block leading-none">BRO University</span>
                <span className="text-[9px] text-white/25 font-bold tracking-[0.15em] uppercase">Deep Tech</span>
              </div>
            </div>
            <p className="text-white/25 text-sm max-w-xs leading-relaxed font-medium">
              India's next generation deep tech university. A research driven
              ecosystem where students become innovators and creators.
            </p>
            <p className="text-bro-orange font-black text-sm mt-3">Race Up Your Brain.</p>
          </div>

          {/* Links */}
          <div>
            <h4 className="font-bold text-[10px] tracking-[0.2em] uppercase text-white/40 mb-5">Explore</h4>
            <ul className="space-y-2.5">
              {[
                { label: "About", href: "#about" },
                { label: "Programs", href: "#programs" },
                { label: "Research", href: "#research" },
                { label: "HEY BRO", href: "#heybro" },
                { label: "Interest", href: "#interest-form" },
              ].map((link) => (
                <li key={link.label}>
                  <a href={link.href} className="text-white/30 hover:text-bro-orange transition-colors text-sm font-medium">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-bold text-[10px] tracking-[0.2em] uppercase text-white/40 mb-5">Connect</h4>
            <ul className="space-y-2.5">
              <li><span className="text-white/30 text-sm font-medium">hello@brouniversity.in</span></li>
              <li><span className="text-white/30 text-sm font-medium">invest@brouniversity.in</span></li>
              <li className="pt-4">
                <div className="flex gap-1.5">
                  <span className="text-[9px] font-bold px-2.5 py-1 rounded-full bg-bro-orange/15 text-bro-orange">Neuroscience</span>
                  <span className="text-[9px] font-bold px-2.5 py-1 rounded-full bg-white/[0.04] text-white/20">AI</span>
                  <span className="text-[9px] font-bold px-2.5 py-1 rounded-full bg-white/[0.04] text-white/20">Semi</span>
                </div>
              </li>
            </ul>
          </div>
        </motion.div>

        {/* Bottom */}
        <div className="pt-6 flex flex-col md:flex-row items-center justify-between gap-3">
          <p className="text-white/15 text-xs font-medium">&copy; 2026 BRO University. All rights reserved.</p>
          <p className="text-white/15 text-xs font-medium">
            Developed by{" "}
            <a href="https://synovahouse.com" target="_blank" rel="noopener noreferrer" className="text-bro-orange/60 hover:text-bro-orange transition-colors font-bold">
              synovahouse.com
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
