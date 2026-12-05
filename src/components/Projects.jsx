import React from 'react';
import { motion } from 'framer-motion';

export default function Projects() {
  const projects = [
    {
      title: "SnapURL — URL Shortener SaaS",
      desc: "An enterprise URL shortening engine built to handle high-frequency redirects. Features detailed analytics logs, dynamic QR-codes, custom slug branding, and cookie-based secure dashboard access.",
      icon: (
        <svg className="w-6 h-6 text-[#e6d5c3]" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
          <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" />
          <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" />
        </svg>
      ),
      tags: ["React", "Express.js", "MongoDB", "Tailwind CSS"],
      liveLink: "https://demo.com",
      githubLink: "https://github.com"
    },
   {
  title: "Kairo — Luxury Watch E-Commerce",

  desc: "A modern luxury watch e-commerce website built with JavaScript , Node.js , MongoDB , Express.js ,React and Tailwind CSS, featuring elegant product showcases, smooth animations, responsive layouts, and a premium shopping experience.",

  icon: (
    <svg
      className="w-6 h-6 text-[#e6d5c3]"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      viewBox="0 0 24 24"
    >
      <rect x="2" y="3" width="20" height="14" rx="2" ry="2" />
      <line x1="8" y1="21" x2="16" y2="21" />
      <line x1="12" y1="17" x2="12" y2="21" />
    </svg>
  ),

  tags: [
  "React",
  "Node.js",
  "Express.js",
  "MongoDB",
  "Tailwind CSS",
  "Framer Motion"
],

  liveLink: "https://demo.com",
  githubLink: "https://github.com"
},
    {
      title: "JWT Authentication Engine",
      desc: "A secure onboarding authentication suite containing double-pass bcrypt password hashes, JSON Web Token authorizations, HTTP-only secure cookie sessions, and active role guards.",
      icon: (
        <svg className="w-6 h-6 text-[#e6d5c3]" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
          <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
          <polyline points="9 11 11 13 15 9" />
        </svg>
      ),
      tags: ["React", "Node.js", "Express.js", "MongoDB"],

liveLink: "https://your-deployed-site.com",
githubLink: "https://github.com/Safa-Nk/short-url"
    }
  ];

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.15
      }
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 0.7, cubicBezier: [0.16, 1, 0.3, 1] }
    }
  };

  return (
    <section id="projects" className="px-6 md:px-12 lg:px-20 py-20 bg-[#c9b29b]/15 rounded-[60px] mx-4 my-8 border-[4px] border-[#2b2118] relative overflow-hidden">
      
      {/* Background ambient lighting */}
      <div className="absolute bottom-[-10%] right-[-10%] w-[350px] h-[350px] rounded-full bg-[#8b5e3c]/5 blur-3xl pointer-events-none z-0"></div>

      <div className="max-w-7xl mx-auto space-y-16 relative z-10">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-6 border-b-2 border-[#2b2118]/15">
          <div className="space-y-3">
            <span className="uppercase tracking-[5px] text-xs font-bold text-[#8b5e3c] block">
              Works
            </span>
            <h2 className="text-3xl md:text-5xl font-extrabold font-display leading-tight text-[#2b2118] uppercase">
              Featured Projects
            </h2>
          </div>
          <div>
            <p className="text-xs uppercase tracking-widest text-[#2b2118]/60 font-black md:text-right">
              [ 01 - 03 Showcase ]
            </p>
          </div>
        </div>

        {/* Project Cards Grid */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {projects.map((project, idx) => (
            <motion.div 
              key={project.title}
              variants={cardVariants}
              whileHover={{ y: -7, scale: 1.01 }}
              className="bg-[#e6d5c3] rounded-[40px] p-8 shadow-luxury border-2 border-[#2b2118] flex flex-col justify-between transition-all duration-300 relative group overflow-hidden bg-white/10 backdrop-blur-xs cursor-pointer"
            >
              {/* Premium Top Border Hover Effect */}
              <div className="absolute top-0 left-0 w-full h-[4px] bg-gradient-to-r from-[#c9b29b] to-[#8b5e3c] scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left"></div>

              <div>
                <div className="flex justify-between items-center mb-6">
                  <div className="p-3 bg-[#2b2118] rounded-2xl flex items-center justify-center border border-[#8b5e3c]/20 shadow-md">
                    {project.icon}
                  </div>
                  <span className="text-[10px] font-bold text-[#8b5e3c] tracking-widest uppercase">
                    0{idx + 1} // MERN Stack
                  </span>
                </div>

                <h3 className="font-display font-bold text-xl text-[#2b2118] mb-3 leading-snug uppercase tracking-tight">
                  {project.title}
                </h3>
                
                <p className="text-xs text-[#2b2118]/80 leading-relaxed font-normal mb-8">
                  {project.desc}
                </p>
              </div>

              <div>
                {/* Tech Tags */}
                <div className="flex flex-wrap gap-1.5 mb-6">
                  {project.tags.map((tag) => (
                    <span 
                      key={tag} 
                      className="text-[9px] font-bold tracking-tight bg-white border border-[#2b2118]/15 text-[#2b2118] px-2.5 py-1 rounded-full uppercase"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Card Actions */}
                <div className="flex items-center justify-between pt-4 border-t border-[#2b2118]/15">
                  <a 
                    href={project.liveLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1.5 text-xs font-bold text-[#8b5e3c] hover:text-[#2b2118] transition-colors"
                  >
                    <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
                      <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
                      <polyline points="15 3 21 3 21 9" />
                      <line x1="10" y1="14" x2="21" y2="3" />
                    </svg>
                    Live Demo
                  </a>

                  <a 
                    href={project.githubLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1.5 text-xs font-bold text-[#2b2118] hover:text-[#8b5e3c] transition-colors"
                  >
                    <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 24 24">
                      <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.477 2 12c0 4.42 2.865 8.166 6.839 9.489.5.092.682-.217.682-.482 0-.237-.008-.866-.013-1.7-2.782.603-3.369-1.34-3.369-1.34-.454-1.156-1.11-1.462-1.11-1.462-.908-.62.069-.608.069-.608 1.003.07 1.531 1.03 1.531 1.03.892 1.529 2.341 1.087 2.91.831.092-.646.35-1.086.636-1.336-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.029-2.683-.103-.253-.446-1.27.098-2.647 0 0 .84-.269 2.75 1.025A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.294 2.747-1.025 2.747-1.025.546 1.377.203 2.394.1 2.647.64.699 1.028 1.592 1.028 2.683 0 3.842-2.339 4.687-4.566 4.935.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.743 0 .267.18.579.688.481C19.137 20.162 22 16.418 22 12c0-5.523-4.477-10-10-10z" />
                    </svg>
                    Codebase
                  </a>
                </div>
              </div>

            </motion.div>
          ))}
        </motion.div>

      </div>

    </section>
  );
}
