import React from 'react';
import { motion } from 'framer-motion';

export default function About() {
  const cards = [
    {
      icon: (
        <svg className="w-6 h-6 text-[#8b5e3c]" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
          <circle cx="12" cy="8" r="7" />
          <polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88" />
        </svg>
      ),
    title: "1+ Years of Experience",
desc: "Building modern full-stack projects and improving development skills."
    },
    {
      icon: (
        <svg className="w-6 h-6 text-[#8b5e3c]" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
          <polyline points="16 18 22 12 16 6" />
          <polyline points="8 6 2 12 8 18" />
        </svg>
      ),
  title: "MERN Stack",
desc: "Creating modern, responsive, and scalable web applications."
    },
    {
      icon: (
        <svg className="w-6 h-6 text-[#8b5e3c]" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
          <rect x="2" y="3" width="20" height="14" rx="2" ry="2" />
          <line x1="8" y1="21" x2="16" y2="21" />
          <line x1="12" y1="17" x2="12" y2="21" />
        </svg>
      ),
     title: "Frontend Focused",
desc: "Designing intuitive interfaces with attention to detail and user experience."
    },
    {
      icon: (
        <svg className="w-6 h-6 text-[#8b5e3c]" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
          <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
          <line x1="12" y1="8" x2="12" y2="12" />
          <line x1="12" y1="16" x2="12.01" y2="16" />
        </svg>
      ),
     title: "API Integration",
desc: "Connecting frontend interfaces with scalable backend services and APIs."
    }
  ];

  return (
    <section id="about" className="px-6 md:px-12 lg:px-20 py-20 bg-[#c9b29b]/15 rounded-[60px] mx-4 my-8 relative overflow-hidden border-[4px] border-[#2b2118]">
      
      {/* Golden soft background light */}
      <div className="absolute top-[-10%] right-[-10%] w-[350px] h-[350px] rounded-full bg-[#8b5e3c]/10 blur-3xl pointer-events-none z-0"></div>
      <div className="absolute bottom-[-10%] left-[-10%] w-[350px] h-[350px] rounded-full bg-[#c9b29b]/20 blur-3xl pointer-events-none z-0"></div>

      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center relative z-10">
        
        {/* Left Column: Description */}
        <motion.div 
          initial={{ opacity: 0, x: -35 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="space-y-6"
        >
          <span className="uppercase tracking-[5px] text-xs font-bold text-[#8b5e3c] block">
  About Me
</span>

<h2 className="text-3xl md:text-5xl font-extrabold font-display leading-tight text-[#2b2118] uppercase">
  Crafting Modern & Scalable Web Applications
</h2>

<p className="text-[#2b2118]/85 leading-relaxed font-normal">
  I’m a MERN Stack Developer passionate about building modern,
  responsive, and user-focused web applications that combine clean
  design with efficient functionality.
</p>

<p className="text-[#2b2118]/80 leading-relaxed font-normal text-sm border-l-2 border-[#8b5e3c] pl-4 italic">
  My focus is on creating seamless digital experiences through
  maintainable code, intuitive interfaces, and performance-driven
  development practices.
</p>
        </motion.div>

        {/* Right Column: Dynamic Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {cards.map((card, i) => (
            <motion.div 
              key={card.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15, duration: 0.6 }}
              whileHover={{ y: -6, scale: 1.02 }}
              className="bg-[#e6d5c3] rounded-[32px] p-6 shadow-luxury border border-[#c9b29b]/40 flex flex-col items-start gap-4 transition-all duration-300 cursor-pointer"
            >
              <div className="p-3 bg-[#c9b29b]/35 rounded-2xl flex items-center justify-center border border-[#8b5e3c]/20">
                {card.icon}
              </div>
              <div>
                <h3 className="font-display font-bold text-base text-[#2b2118] uppercase tracking-tight">
                  {card.title}
                </h3>
                <p className="text-xs text-[#2b2118]/70 mt-1 font-normal leading-snug">
                  {card.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

      </div>

    </section>
  );
}
