import React from 'react';
import { motion } from 'framer-motion';
import safaPortrait from '../assets/hero.png';

export default function Hero() {
  const educationItems = [
    {
      degree: "Self-Taught Full Stack Bootcamps",
      issuer: "Node.js & MongoDB Masterclass (2024 - 2025)",
      desc: "Intensive training in server-side engines, database architectures, and API designs."
    },
    {
      degree: "Creative Frontend Specialized Program",
      issuer: "React, Framer Motion, Tailwind (2024)",
      desc: "Specialized in liquid layouts, interactive micro-animations, and luxury UX aesthetics."
    }
  ];

  const journeyItems = [
    {
      role: "MERN Stack Developer",
      company: "Freelance & Open Source Projects",
      date: "2024 - Present"
    },
    {
      role: "Frontend UI/UX Specialist",
      company: "Interactive Digital Templates",
      date: "2024"
    }
  ];

  return (
    <section className="min-h-screen px-4 md:px-8 py-10 relative overflow-hidden bg-[#e6d5c3] flex items-center justify-center">
      
      {/* Outer Luxury Frame mimicking a Creative Profile Poster */}
      <div className="w-full max-w-[1250px] bg-[#e6d5c3] border-[6px] border-[#2b2118] rounded-[48px] p-6 md:p-12 shadow-2xl relative flex flex-col justify-between overflow-hidden gap-12 lg:gap-16">
        
        {/* Subtle background grain/paper overlay */}
        <div className="absolute inset-0 bg-noise opacity-5 pointer-events-none"></div>

        {/* 1. TOP SECTION: Giant Header */}
        <div className="flex flex-col lg:flex-row justify-between items-start w-full relative z-10 border-b-2 border-[#2b2118]/15 pb-8 gap-4">
          <div className="space-y-1">
            <motion.h1 
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="text-5xl md:text-8xl font-black font-display tracking-tight text-[#2b2118] leading-[0.85] uppercase"
            >
              SAFA NK
            </motion.h1>
            <motion.p 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2, duration: 0.6 }}
              className="text-sm md:text-xl font-bold text-[#8b5e3c] tracking-widest uppercase mt-2"
            >
              @ Full Stack MERN Developer
            </motion.p>
          </div>

          {/* Vertical right side label */}
          <div className="hidden lg:block absolute top-0 right-[-30px] origin-bottom-right rotate-90 uppercase text-[9px] tracking-[10px] font-black text-[#2b2118]/50">
            creativeDEVELOPER
          </div>
        </div>

        {/* 2. BODY SECTION: Left Column, Center Image, Right Column */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start relative z-10">
          
          {/* LEFT COLUMN: Creative DNA, Portfolio & Contact */}
          <div className="lg:col-span-4 space-y-8 flex flex-col justify-between h-full">
            
            {/* Creative DNA Card */}
            <motion.div 
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3, duration: 0.7 }}
              className="bg-[#2b2118] text-[#e6d5c3] p-6 rounded-3xl space-y-4 shadow-lg border border-[#8b5e3c]/25 relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-24 h-24 bg-[#8b5e3c]/10 rounded-full blur-xl pointer-events-none"></div>
              
              <div className="space-y-1.5">
                <span className="text-[10px] tracking-[4px] font-black text-[#8b5e3c] uppercase block">
                  CREATIVE DNA
                </span>
                <h3 className="text-sm font-bold tracking-wider">
                  MERN STACK <span className="text-[#8b5e3c]">|</span> PREMIUM UI
                </h3>
              </div>
              
              <div className="border-t border-white/10 pt-3">
                <h4 className="text-[11px] font-black uppercase text-[#8b5e3c] tracking-widest mb-1.5">
                  THE FULL-STACK ENGINEER
                </h4>
                <p className="text-[11px] text-[#e6d5c3]/80 leading-relaxed font-normal">
                  I am a multi-disciplinary full stack developer who transforms dry technical specifications into compelling, highly responsive web solutions. Synthesizing advanced database designs with pixel-perfect responsive layouts.
                </p>
              </div>
            </motion.div>

            {/* Portfolio Channels */}
            <div className="space-y-3.5">
              <span className="text-[10px] tracking-[3px] font-black text-[#8b5e3c] uppercase block">
                PORTFOLIO
              </span>
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-2 bg-[#c9b29b]/25 border border-[#8b5e3c]/20 px-3.5 py-2 rounded-2xl">
                  <svg className="w-3.5 h-3.5 text-[#2b2118]" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                    <polyline points="14 2 14 8 20 8" />
                  </svg>
                  <span className="text-[9px] font-bold text-[#2b2118] uppercase">Resume</span>
                </div>
                <div className="flex items-center gap-2 bg-[#c9b29b]/25 border border-[#8b5e3c]/20 px-3.5 py-2 rounded-2xl">
                  <svg className="w-3.5 h-3.5 text-[#2b2118]" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                    <rect x="2" y="3" width="20" height="14" rx="2" ry="2" />
                    <line x1="8" y1="21" x2="16" y2="21" />
                  </svg>
                  <span className="text-[9px] font-bold text-[#2b2118] uppercase">Web</span>
                </div>
                <span className="text-[9px] text-[#2b2118]/60 font-black tracking-tighter animate-pulse">
                  ← Click to view
                </span>
              </div>
            </div>

          </div>

          {/* CENTER COLUMN: Asymmetric Cutout Portrait */}
          <div className="lg:col-span-4 flex justify-center items-center py-6 relative">
            
            {/* Stylized background arch frames behind portrait to maximize high-fashion poster vibe */}
            <div className="absolute inset-0 flex justify-center items-center pointer-events-none">
              <div className="w-[280px] h-[380px] rounded-t-full border-2 border-[#8b5e3c]/20 z-0"></div>
              <div className="absolute w-[240px] h-[340px] rounded-t-full border border-[#8b5e3c]/10 z-0"></div>
            </div>

            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1.1, ease: "easeOut" }}
              className="relative w-[280px] md:w-[320px] h-[380px] md:h-[430px] rounded-t-full overflow-hidden border-[4px] border-[#2b2118] shadow-2xl z-10 bg-[#c9b29b]"
            >
              <img 
                src={safaPortrait} 
                alt="Safa NK Portrait" 
                className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700 ease-out"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#2b2118]/30 via-transparent to-transparent pointer-events-none"></div>
            </motion.div>

            {/* Custom vector drawing matching the arrow in mock */}
            <div className="absolute right-[-20px] top-[40%] hidden lg:block text-[#8b5e3c]">
              <svg className="w-12 h-12" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 4.5l-15 15m0 0h11.25m-11.25 0V7.5" />
              </svg>
            </div>
          </div>

          {/* RIGHT COLUMN: Education, Skills Cloud & Translucent Journey timeline */}
          <div className="lg:col-span-4 space-y-6 flex flex-col justify-between h-full">
            
            {/* Education Timeline */}
            <div className="space-y-4">
              <span className="text-[10px] tracking-[4px] font-black text-[#8b5e3c] uppercase block">
                EDUCATION
              </span>
              <div className="space-y-3.5">
                {educationItems.map((item, idx) => (
                  <div key={idx} className="relative pl-4 border-l-2 border-[#8b5e3c]/35 space-y-0.5">
                    <h4 className="text-xs font-bold text-[#2b2118] uppercase">
                      {item.degree}
                    </h4>
                    <p className="text-[9px] font-semibold text-[#8b5e3c] uppercase">
                      {item.issuer}
                    </p>
                    <p className="text-[9px] text-[#2b2118]/70 leading-snug font-normal">
                      {item.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Skills Tagline cloud */}
            <div className="space-y-2">
              <span className="text-[10px] tracking-[3px] font-black text-[#8b5e3c] uppercase block">
                SKILLS
              </span>
              <p className="text-[10px] font-bold text-[#2b2118]/85 uppercase leading-normal tracking-wide">
                React.js • Tailwind CSS • JavaScript • HTML/CSS • Node.js • Express.js • MongoDB • REST APIs • Git • GitHub • Postman • Custom UX Auditing
              </p>
            </div>

            {/* Translucent Journey Container */}
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.7 }}
              className="bg-[#2b2118] text-[#e6d5c3] p-5 rounded-3xl space-y-3 shadow-lg border border-white/10"
            >
              <div className="flex items-center justify-between pb-2 border-b border-white/15">
                <span className="text-[10px] tracking-[3px] font-black text-[#8b5e3c] uppercase">
                  My JOURNEY
                </span>
                <span className="text-[9px] font-bold text-white/50">
                  EST. 2024
                </span>
              </div>
              
              <div className="space-y-3">
                {journeyItems.map((job, idx) => (
                  <div key={idx} className="space-y-0.5">
                    <div className="flex justify-between items-center">
                      <h4 className="text-[11px] font-black uppercase text-[#e6d5c3]">
                        {job.role}
                      </h4>
                      <span className="text-[9px] font-bold text-[#8b5e3c]">
                        {job.date}
                      </span>
                    </div>
                    <p className="text-[9px] text-[#e6d5c3]/70 font-semibold uppercase">
                      {job.company}
                    </p>
                  </div>
                ))}
              </div>
            </motion.div>

          </div>

        </div>

      </div>

    </section>
  );
}
