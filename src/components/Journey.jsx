import React from 'react';
import { motion } from 'framer-motion';

export default function Journey() {
  const steps = [
    {
      year: "2025",
      title: "Synthesizing MERN Stack Architectures",
      desc: "Delved deep into production-grade systems. Formulated secure auth methods, live socket triggers, high-performance database schemas, and structured MERN applications.",
      points: ["Mastered advanced Node/Express API routes", "Engineered secure backend JWT schemas", "Built interactive portfolio dashboards"]
    },
    {
      year: "2024",
      title: "Core Full Stack & JavaScript Inception",
      desc: "Initiated full stack learning pathway. Mastered the core structures of JavaScript, asynchronous scripting, dynamic CSS layouts, and fundamental React hooks.",
      points: ["Mastered Vanilla CSS responsive systems", "Studied modular coding best practices", "Designed custom portfolio templates"]
    }
  ];

  return (
    <section id="journey" className="px-6 md:px-12 lg:px-20 py-20 relative overflow-hidden">
      
      {/* Background visual element */}
      <div className="absolute top-[20%] left-[-10%] w-[350px] h-[350px] rounded-full bg-[#8b5e3c]/5 blur-3xl pointer-events-none z-0"></div>

      <div className="max-w-4xl mx-auto space-y-16 relative z-10">
        
        {/* Title */}
        <div className="text-center space-y-3">
          <span className="uppercase tracking-[5px] text-xs font-bold text-[#8b5e3c] block">
            Milestones
          </span>
          <h2 className="text-3xl md:text-5xl font-extrabold font-display leading-tight text-[#2b2118] uppercase">
            Coding Journey
          </h2>
          <div className="w-16 h-1 bg-[#8b5e3c] mx-auto rounded-full mt-2"></div>
        </div>

        {/* Vertical Timeline Layout */}
        <div className="relative border-l-2 border-[#c9b29b]/40 ml-4 md:ml-8 pl-8 md:pl-12 space-y-12 py-4">
          
          {steps.map((step, idx) => (
            <motion.div 
              key={step.year}
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.7, delay: idx * 0.15 }}
              className="relative group"
            >
              {/* Animated node bullet */}
              <div className="absolute left-[-41px] md:left-[-57px] top-1.5 w-6 h-6 rounded-full bg-[#e6d5c3] border-4 border-[#8b5e3c] flex items-center justify-center shadow-md group-hover:scale-110 transition-transform duration-300">
                <div className="w-1.5 h-1.5 rounded-full bg-[#2b2118]"></div>
              </div>

              {/* Card body */}
              <div className="bg-[#c9b29b]/15 rounded-[32px] p-6 md:p-8 border border-[#c9b29b]/30 shadow-xs group-hover:border-[#8b5e3c]/40 transition-colors duration-300">
                
                <div className="flex items-center justify-between mb-4 flex-wrap gap-2">
                  <span className="font-display font-black text-2xl text-[#8b5e3c] tracking-widest">
                    {step.year}
                  </span>
                  
                  <span className="text-[10px] font-bold bg-[#2b2118] text-[#e6d5c3] px-3.5 py-1 rounded-full uppercase tracking-wider">
                    Milestone 0{2 - idx}
                  </span>
                </div>

                <h3 className="font-display font-bold text-lg md:text-xl text-[#2b2118] uppercase mb-2">
                  {step.title}
                </h3>
                
                <p className="text-xs md:text-sm text-[#2b2118]/80 leading-relaxed font-normal mb-6">
                  {step.desc}
                </p>

                {/* Bullets grid */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                  {step.points.map((point) => (
                    <div 
                      key={point} 
                      className="p-3 bg-[#e6d5c3] rounded-xl border border-white/60 flex items-center gap-2 shadow-2xs"
                    >
                      <svg className="w-3.5 h-3.5 text-[#8b5e3c] shrink-0" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
                        <path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z" />
                        <path d="m5 3 1 2.5L8.5 6 6 7 5 9.5 4 7 1.5 6 4 5.5z" />
                      </svg>
                      <span className="text-[10px] font-bold text-[#2b2118]/90 tracking-tight leading-tight">{point}</span>
                    </div>
                  ))}
                </div>

              </div>
            </motion.div>
          ))}
        </div>

      </div>

    </section>
  );
}
