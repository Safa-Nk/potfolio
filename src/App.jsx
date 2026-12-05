import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence, useScroll, useSpring } from 'framer-motion';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Journey from './components/Journey';
import Certificates from './components/Certificates';
import Contact from './components/Contact';

export default function App() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  const [loading, setLoading] = useState(true);
  const [hoveredIdx, setHoveredIdx] = useState(null);

  useEffect(() => {
    // sessionStorage guard prevents annoying loader loops during development HMR reloads!
    const hasLoaded = sessionStorage.getItem('portfolio-loaded');
    if (hasLoaded) {
      setLoading(false);
    } else {
      const timer = setTimeout(() => {
        setLoading(false);
        sessionStorage.setItem('portfolio-loaded', 'true');
      }, 1400); // Cinematic, swift preloader duration
      return () => clearTimeout(timer);
    }
  }, []);

  const navLinks = [
    { name: "About", href: "#about" },
    { name: "Skills", href: "#skills" },
    { name: "Projects", href: "#projects" },
    { name: "Journey", href: "#journey" },
    { name: "Certificates", href: "#certificates" },
    { name: "Contact", href: "#contact" }
  ];

  return (
    <div className="min-h-screen bg-[#e6d5c3] text-[#2b2118] font-sans antialiased relative selection:bg-[#2b2118] selection:text-[#e6d5c3]">
      
      {/* 1. CINEMATIC CURTAIN PRELOADER */}
      <AnimatePresence>
        {loading && (
          <motion.div 
            initial={{ y: 0 }}
            exit={{ 
              y: "-100%",
              transition: { duration: 0.95, ease: [0.76, 0, 0.24, 1] }
            }}
            className="fixed inset-0 bg-[#2b2118] text-[#e6d5c3] z-50 flex flex-col justify-between p-12 overflow-hidden"
          >
            {/* Soft decorative background preloader flare */}
            <div className="absolute top-[-20%] left-[-20%] w-[500px] h-[500px] rounded-full bg-[#8b5e3c]/15 blur-[120px] pointer-events-none z-0"></div>

            {/* Top Row */}
            <div className="flex justify-between items-center text-xs font-black uppercase tracking-[5px] text-[#8b5e3c] relative z-10">
              <span>SAFA NK</span>
              <span>© {new Date().getFullYear()}</span>
            </div>

            {/* Middle Row: Animated Mask Text */}
            <div className="text-center space-y-4 relative z-10">
              <div className="overflow-hidden">
                <motion.h2 
                  initial={{ y: 80, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.15 }}
                  className="text-4xl md:text-7xl font-black font-display tracking-widest uppercase leading-none"
                >
                  CRAFTING WEB
                </motion.h2>
              </div>
              <div className="overflow-hidden">
                <motion.h2 
                  initial={{ y: 80, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.25 }}
                  className="text-4xl md:text-7xl font-black font-display tracking-widest uppercase leading-none text-[#c9b29b]"
                >
                  EXPERIENCES
                </motion.h2>
              </div>
              <motion.div 
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 0.8, delay: 0.4 }}
                className="w-24 h-1 bg-[#8b5e3c] mx-auto rounded-full mt-4 origin-center"
              />
            </div>

            {/* Bottom Row */}
            <div className="flex justify-between items-end text-xs font-semibold uppercase tracking-widest text-[#e6d5c3]/50 relative z-10">
              <span>CREATIVE MERN ARCHITECT</span>
              <span className="text-[14px] font-black text-[#8b5e3c] tracking-[2px] animate-pulse">LOADING</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Luxury Progress Scroll Bar */}
      <motion.div 
        style={{ scaleX }}
        className="fixed top-0 left-0 right-0 h-[4px] bg-gradient-to-r from-[#c9b29b] to-[#8b5e3c] origin-left z-50"
      />

      {/* Sticky Header Nav */}
      <header className="sticky top-0 left-0 w-full bg-[#e6d5c3]/85 backdrop-blur-md border-b border-[#c9b29b]/35 px-6 md:px-12 py-5 flex items-center justify-between z-40">
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
          className="flex items-center gap-2.5 cursor-pointer"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        >
          <span className="w-2.5 h-2.5 rounded-full bg-[#8b5e3c]"></span>
          <span className="font-display font-black text-xl tracking-wider text-[#2b2118] uppercase">SAFA NK</span>
        </motion.div>
        
        {/* Modern navigation menu with elastic capsule hover highlights */}
        <nav className="hidden md:flex items-center gap-2">
          {navLinks.map((link, idx) => (
            <motion.a 
              key={link.name}
              href={link.href}
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.08, duration: 0.4 }}
              onMouseEnter={() => setHoveredIdx(idx)}
              onMouseLeave={() => setHoveredIdx(null)}
              className="text-xs uppercase tracking-widest font-black text-[#2b2118]/80 hover:text-[#2b2118] relative px-4.5 py-2.5 transition-colors duration-200"
            >
              <span className="relative z-10">{link.name}</span>
              {hoveredIdx === idx && (
                <motion.span 
                  layoutId="nav-hover-capsule"
                  className="absolute inset-0 bg-[#8b5e3c]/15 rounded-full z-0 border border-[#8b5e3c]/20"
                  transition={{ type: "spring", stiffness: 350, damping: 26 }}
                />
              )}
            </motion.a>
          ))}
        </nav>
      </header>

      {/* Main Sections Wrapper */}
      <main className="max-w-[1400px] mx-auto overflow-hidden">
        
        {/* Dynamic scale camera zoom when curtain exits */}
        <motion.div
          initial={{ scale: 0.98, opacity: 0 }}
          animate={loading ? {} : { scale: 1, opacity: 1 }}
          transition={{ duration: 0.95, ease: [0.16, 1, 0.3, 1] }}
        >
          <Hero />
          <About />
          <Skills />
          <Projects />
          <Journey />
          <Certificates />
          <Contact />
        </motion.div>

      </main>

      {/* Premium Footer */}
      <footer className="w-full border-t border-[#c9b29b]/40 py-10 px-6 text-center bg-[#c9b29b]/10">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4 text-xs font-semibold uppercase tracking-wider text-[#2b2118]/60">
          <p>© {new Date().getFullYear()} SAFA NK • ALL RIGHTS RESERVED</p>
          <p className="flex items-center gap-1.5 justify-center">
            <span>BUILT WITH REACT + TAILWIND V4 + FRAMER MOTION</span>
          </p>
        </div>
      </footer>

    </div>
  );
}
