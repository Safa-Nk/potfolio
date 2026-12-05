import React, { useState } from 'react';
import { motion } from 'framer-motion';

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    setStatus('sending');
    setTimeout(() => {
      setStatus('success');
      setForm({ name: '', email: '', message: '' });
    }, 1500);
  };

  return (
    <section id="contact" className="px-6 md:px-12 lg:px-20 py-20 relative overflow-hidden">
      
      {/* Visual background blurs */}
      <div className="absolute bottom-[-10%] right-[-10%] w-[350px] h-[350px] rounded-full bg-[#8b5e3c]/10 blur-3xl pointer-events-none z-0"></div>

      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-start z-10 relative">
        
        {/* Left side details */}
        <motion.div 
          initial={{ opacity: 0, x: -35 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="space-y-8"
        >
          <div className="space-y-4">
            <span className="uppercase tracking-[5px] text-xs font-bold text-[#8b5e3c] block">
              Contact
            </span>
            <h2 className="text-4xl md:text-5xl font-extrabold font-display leading-[1.1] text-[#2b2118] uppercase tracking-tight">
              Let’s build <br />
              something <br />
              amazing together.
            </h2>
            <p className="text-[#2b2118]/80 leading-relaxed font-normal max-w-md pt-2">
              Have an abstract concept, complex workflow, or open engineering role? I am always excited to discuss full-stack solutions, custom dashboards, or backend systems.
            </p>
          </div>

          {/* Detailed contact channels */}
          <div className="space-y-4 pt-4 border-t border-[#2b2118]/15">
            <a 
              href="mailto:safank@gmail.com" 
              className="flex items-center gap-4 group p-1.5 hover:translate-x-1 transition-all duration-300 w-fit"
            >
              <div className="p-3 bg-[#c9b29b]/30 rounded-2xl text-[#8b5e3c] group-hover:bg-[#8b5e3c] group-hover:text-[#e6d5c3] transition-colors duration-300">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
                  <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                  <polyline points="22,6 12,13 2,6" />
                </svg>
              </div>
              <div>
                <p className="text-[10px] text-[#2b2118]/50 uppercase tracking-widest font-bold">Email Address</p>
                <p className="text-sm font-bold text-[#2b2118]">safank@gmail.com</p>
              </div>
            </a>

            <a 
              href="https://linkedin.com" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="flex items-center gap-4 group p-1.5 hover:translate-x-1 transition-all duration-300 w-fit"
            >
              <div className="p-3 bg-[#c9b29b]/30 rounded-2xl text-[#8b5e3c] group-hover:bg-[#8b5e3c] group-hover:text-[#e6d5c3] transition-colors duration-300">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.779-1.75-1.75s.784-1.75 1.75-1.75 1.75.779 1.75 1.75-.784 1.75-1.75 1.75zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
                </svg>
              </div>
              <div>
                <p className="text-[10px] text-[#2b2118]/50 uppercase tracking-widest font-bold">LinkedIn</p>
                <p className="text-sm font-bold text-[#2b2118]">linkedin.com/in/safank</p>
              </div>
            </a>

            <a 
              href="https://github.com" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="flex items-center gap-4 group p-1.5 hover:translate-x-1 transition-all duration-300 w-fit"
            >
              <div className="p-3 bg-[#c9b29b]/30 rounded-2xl text-[#8b5e3c] group-hover:bg-[#8b5e3c] group-hover:text-[#e6d5c3] transition-colors duration-300">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.477 2 12c0 4.42 2.865 8.166 6.839 9.489.5.092.682-.217.682-.482 0-.237-.008-.866-.013-1.7-2.782.603-3.369-1.34-3.369-1.34-.454-1.156-1.11-1.462-1.11-1.462-.908-.62.069-.608.069-.608 1.003.07 1.531 1.03 1.531 1.03.892 1.529 2.341 1.087 2.91.831.092-.646.35-1.086.636-1.336-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.029-2.683-.103-.253-.446-1.27.098-2.647 0 0 .84-.269 2.75 1.025A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.294 2.747-1.025 2.747-1.025.546 1.377.203 2.394.1 2.647.64.699 1.028 1.592 1.028 2.683 0 3.842-2.339 4.687-4.566 4.935.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.743 0 .267.18.579.688.481C19.137 20.162 22 16.418 22 12c0-5.523-4.477-10-10-10z" />
                </svg>
              </div>
              <div>
                <p className="text-[10px] text-[#2b2118]/50 uppercase tracking-widest font-bold">GitHub</p>
                <p className="text-sm font-bold text-[#2b2118]">github.com/safank</p>
              </div>
            </a>
          </div>
        </motion.div>

        {/* Right side form */}
        <motion.div 
          initial={{ opacity: 0, x: 35 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="bg-[#c9b29b]/15 rounded-[40px] p-8 md:p-10 border border-[#c9b29b]/35 shadow-sm w-full"
        >
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-2">
              <label htmlFor="name" className="text-xs uppercase tracking-wider font-bold text-[#2b2118]">Your Name</label>
              <input 
                id="name"
                type="text" 
                required
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                className="w-full px-5 py-4 rounded-2xl bg-[#e6d5c3] border border-[#c9b29b]/40 text-[#2b2118] focus:outline-none focus:border-[#8b5e3c] transition-colors duration-200"
                placeholder="Alex Mercer"
              />
            </div>

            <div className="space-y-2">
              <label htmlFor="email" className="text-xs uppercase tracking-wider font-bold text-[#2b2118]">Email Address</label>
              <input 
                id="email"
                type="email" 
                required
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                className="w-full px-5 py-4 rounded-2xl bg-[#e6d5c3] border border-[#c9b29b]/40 text-[#2b2118] focus:outline-none focus:border-[#8b5e3c] transition-colors duration-200"
                placeholder="alex@company.com"
              />
            </div>

            <div className="space-y-2">
              <label htmlFor="message" className="text-xs uppercase tracking-wider font-bold text-[#2b2118]">Project Brief</label>
              <textarea 
                id="message"
                required
                rows={4}
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                className="w-full px-5 py-4 rounded-2xl bg-[#e6d5c3] border border-[#c9b29b]/40 text-[#2b2118] focus:outline-none focus:border-[#8b5e3c] transition-colors duration-200 resize-none"
                placeholder="Let's build a secure MERN analytics portal..."
              />
            </div>

            <button 
              type="submit" 
              disabled={status === 'sending' || status === 'success'}
              className="w-full py-4 bg-[#2b2118] text-[#e6d5c3] hover:bg-[#8b5e3c] hover:text-[#2b2118] font-bold rounded-2xl transition-all duration-300 flex items-center justify-center gap-2 group cursor-pointer disabled:opacity-75 disabled:cursor-not-allowed"
            >
              {status === 'sending' ? (
                <span>Dispatching Brief...</span>
              ) : status === 'success' ? (
                <span className="flex items-center gap-2">
                  <svg className="w-4 h-4 text-[#8b5e3c]" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
                    <path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z" />
                  </svg>
                  Brief Dispatched Successfully!
                </span>
              ) : (
                <>
                  <svg className="w-4 h-4 transform group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
                    <line x1="22" y1="2" x2="11" y2="13" />
                    <polygon points="22 2 15 22 11 13 2 9" />
                  </svg>
                  Dispatch Brief
                </>
              )}
            </button>
          </form>
        </motion.div>

      </div>

    </section>
  );
}
