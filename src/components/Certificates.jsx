import React from 'react';
import { motion } from 'framer-motion';

export default function Certificates() {
  const certifications = [
    {
      title: "Scientific Computing with Python",
      issuer: "FreeCodeCamp Academy",
      date: "August 2024",
      skills: ["Data Structures", "Algorithmic Scripting", "Python Basics"]
    },
    {
      title: "MERN Stack Masterclass",
      issuer: "Udemy Professional Development",
      date: "December 2024",
      skills: ["API Routing", "NoSQL Aggregations", "Token Session Guards"]
    },
    {
      title: "Dynamic Responsive Web Architect",
      issuer: "Coursera Specialized Program",
      date: "February 2025",
      skills: ["CSS Grid Systems", "Fluid Typography", "UX Design Audits"]
    }
  ];

  return (
    <section id="certificates" className="px-6 md:px-12 lg:px-20 py-20 bg-[#c9b29b]/15 rounded-[60px] mx-4 my-8">
      
      <div className="max-w-7xl mx-auto space-y-12">
        
        {/* Title */}
        <div className="text-center space-y-3">
          <span className="uppercase tracking-[5px] text-xs font-bold text-[#8b5e3c] block">
            Credentials
          </span>
          <h2 className="text-3xl md:text-5xl font-extrabold font-display leading-tight text-[#2b2118] uppercase">
            Certifications
          </h2>
          <div className="w-16 h-1 bg-[#8b5e3c] mx-auto rounded-full mt-2"></div>
        </div>

        {/* Cards list grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {certifications.map((cert, idx) => (
            <motion.div 
              key={cert.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.15, duration: 0.6 }}
              whileHover={{ y: -5, transition: { duration: 0.2 } }}
              className="bg-[#e6d5c3] rounded-[36px] p-8 border border-[#c9b29b]/40 shadow-sm flex flex-col justify-between hover:shadow-lg transition-all duration-300"
            >
              <div>
                <div className="flex justify-between items-center mb-6">
                  <div className="p-3 bg-[#8b5e3c]/20 rounded-xl flex items-center justify-center border border-[#8b5e3c]/35">
                    <svg className="w-5 h-5 text-[#8b5e3c]" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
                      <circle cx="12" cy="8" r="7" />
                      <polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88" />
                    </svg>
                  </div>
                  <span className="text-[9px] font-bold text-[#2b2118]/50 uppercase tracking-widest">
                    [ Verified Credential ]
                  </span>
                </div>

                <h3 className="font-display font-bold text-lg text-[#2b2118] uppercase leading-tight mb-2 tracking-tight">
                  {cert.title}
                </h3>
                
                <p className="text-xs font-bold text-[#8b5e3c] mb-1">
                  {cert.issuer}
                </p>
                <p className="text-[10px] text-[#2b2118]/60 font-semibold mb-6">
                  Completed: {cert.date}
                </p>
              </div>

              <div>
                <div className="space-y-2 border-t border-[#2b2118]/10 pt-4">
                  {cert.skills.map((skill) => (
                    <div key={skill} className="flex items-center gap-2">
                      <svg className="w-3.5 h-3.5 text-[#8b5e3c]" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
                        <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                        <polyline points="22 4 12 14.01 9 11.01" />
                      </svg>
                      <span className="text-[11px] font-semibold text-[#2b2118]/80">{skill}</span>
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
