import React from 'react';
import { motion } from 'framer-motion';

export default function Skills() {
  const skillCategories = [
    {
      title: "Frontend Development",
      icon: (
        <svg className="w-5 h-5 text-[#8b5e3c]" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
          <rect x="3" y="3" width="7" height="7" />
          <rect x="14" y="3" width="7" height="7" />
          <rect x="14" y="14" width="7" height="7" />
          <rect x="3" y="14" width="7" height="7" />
        </svg>
      ),
      skills: ["React.js", "Tailwind CSS", "JavaScript", "HTML / CSS"]
    },
    {
      title: "Backend Development",
      icon: (
        <svg className="w-5 h-5 text-[#8b5e3c]" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
          <rect x="2" y="2" width="20" height="8" rx="2" ry="2" />
          <rect x="2" y="14" width="20" height="8" rx="2" ry="2" />
          <line x1="6" y1="6" x2="6.01" y2="6" />
          <line x1="6" y1="18" x2="6.01" y2="18" />
        </svg>
      ),
 skills: ["Node.js", "Express.js", "MongoDB", "JWT Authentication","TypeScript"]
    },
    {
      title: "Tools & Utilities",
      icon: (
        <svg className="w-5 h-5 text-[#8b5e3c]" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
          <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" />
        </svg>
      ),
      skills: ["Git", "GitHub", "Postman", "VS Code", "MongoDB Compass","Figma","npm","Vercel"]
    }
  ];

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 0.6, ease: "easeOut" }
    }
  };

  return (
    <section id="skills" className="px-6 md:px-12 lg:px-20 py-20 relative overflow-hidden">
      
      {/* Background decorations */}
      <div className="absolute top-[30%] left-[-10%] w-[350px] h-[350px] rounded-full bg-[#8b5e3c]/5 blur-3xl pointer-events-none z-0"></div>

      <div className="max-w-7xl mx-auto space-y-16 relative z-10">
        
        {/* Title */}
        <div className="text-center space-y-3">
          <span className="uppercase tracking-[5px] text-xs font-bold text-[#8b5e3c] block">
            Capabilities
          </span>
          <h2 className="text-3xl md:text-5xl font-extrabold font-display leading-tight text-[#2b2118] uppercase">
            Technical Arsenal
          </h2>
          <div className="w-16 h-1 bg-[#8b5e3c] mx-auto rounded-full mt-2"></div>
        </div>

        {/* Dynamic categories grid */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-3 gap-8"
        >
          {skillCategories.map((cat, i) => (
            <motion.div 
              key={cat.title}
              variants={cardVariants}
              whileHover={{ y: -6 }}
              className="bg-[#c9b29b]/15 rounded-[36px] p-8 border-2 border-[#2b2118] shadow-luxury flex flex-col gap-6 relative transition-all duration-300 bg-white/20 backdrop-blur-xs cursor-pointer"
            >
              {/* Corner decorative notch */}
              <div className="absolute top-4 right-4 w-2 h-2 rounded-full bg-[#8b5e3c] opacity-40"></div>

              <div className="flex items-center gap-3 pb-4 border-b border-[#2b2118]/15">
                <div className="p-2.5 bg-[#e6d5c3] rounded-xl flex items-center justify-center border border-[#c9b29b]/50">
                  {cat.icon}
                </div>
                <h3 className="font-display font-bold text-base text-[#2b2118] uppercase tracking-tight">
                  {cat.title}
                </h3>
              </div>

              {/* Inner Skills Grid */}
              <div className="grid grid-cols-2 gap-3">
                {cat.skills.map((skill) => (
                  <motion.div 
                    key={skill}
                    whileHover={{ y: -3, scale: 1.04 }}
                    className="p-3 bg-[#e6d5c3] rounded-2xl border border-white/60 flex items-center justify-center text-center shadow-xs cursor-default transition-all duration-200"
                  >
                    <span className="text-xs font-semibold text-[#2b2118]">{skill}</span>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>

      </div>

    </section>
  );
}
