export default function App() {
  return (
    <div className="min-h-screen bg-[#e6d5c3] text-[#2b2118] overflow-x-hidden">
      {/* Navbar */}
      <nav className="w-full flex items-center justify-between px-8 py-6 border-b border-[#c9b29b]">
        <h1 className="text-2xl font-bold tracking-wide">SAFA NK</h1>

        <div className="hidden md:flex gap-8 text-sm font-medium">
          <a href="#about" className="hover:text-[#8b5e3c] transition-all">
            About
          </a>
          <a href="#skills" className="hover:text-[#8b5e3c] transition-all">
            Skills
          </a>
          <a href="#projects" className="hover:text-[#8b5e3c] transition-all">
            Projects
          </a>
          <a href="#contact" className="hover:text-[#8b5e3c] transition-all">
            Contact
          </a>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="min-h-[90vh] flex flex-col lg:flex-row items-center justify-between px-8 lg:px-20 py-16 gap-16">
        {/* Left Content */}
        <div className="flex-1 space-y-8">
          <div className="space-y-4">
            <p className="uppercase tracking-[6px] text-sm text-[#8b5e3c] font-semibold">
              Full Stack MERN Developer
            </p>

            <h1 className="text-5xl md:text-7xl font-black leading-tight">
              SAFA <br />
              NK
            </h1>
<p className="text-lg md:text-xl text-[#4b3d31] max-w-xl leading-relaxed">
  I build modern, scalable web experiences with the MERN stack,
  combining creative design with smooth and intuitive interactions.
</p>
          </div>

          {/* Buttons */}
          <div className="flex flex-wrap gap-4">
            <button className="bg-[#2b2118] text-white px-8 py-4 rounded-full hover:scale-105 transition-all duration-300 shadow-lg">
              Download Resume
            </button>

            <button className="border border-[#2b2118] px-8 py-4 rounded-full hover:bg-[#2b2118] hover:text-white transition-all duration-300">
              View Projects
            </button>
          </div>

          {/* Small Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-8">
            <div className="bg-[#d9c6b3] rounded-3xl p-5 shadow-md">
              <h2 className="text-3xl font-bold">5+</h2>
              <p className="text-sm mt-2">Projects</p>
            </div>

            <div className="bg-[#d9c6b3] rounded-3xl p-5 shadow-md">
              <h2 className="text-3xl font-bold">MERN</h2>
              <p className="text-sm mt-2">Stack</p>
            </div>

            <div className="bg-[#d9c6b3] rounded-3xl p-5 shadow-md">
              <h2 className="text-3xl font-bold">UI</h2>
              <p className="text-sm mt-2">Focused</p>
            </div>

            <div className="bg-[#d9c6b3] rounded-3xl p-5 shadow-md">
              <h2 className="text-3xl font-bold">100%</h2>
              <p className="text-sm mt-2">Responsive</p>
            </div>
          </div>
        </div>

        {/* Right Image Section */}
        <div className="flex-1 flex justify-center">
          <div className="relative w-[320px] md:w-[420px] h-[520px] rounded-[40px] bg-[#c9b29b] shadow-2xl overflow-hidden border border-[#b89e84]">
            {/* Decorative Circle */}
            <div className="absolute -top-10 -right-10 w-40 h-40 rounded-full bg-[#8b5e3c]/20 blur-2xl"></div>

            {/* Placeholder Image */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-[260px] h-[380px] rounded-[30px] bg-[#2b2118] flex items-center justify-center text-white text-center px-6 shadow-2xl">
                <div>
                  <h2 className="text-2xl font-bold mb-4">Your Photo</h2>
                  <p className="text-sm text-gray-300 leading-relaxed">
                    Add a professional image here for a premium portfolio look.
                  </p>
                </div>
              </div>
            </div>

            {/* Floating Card */}
            <div className="absolute bottom-6 left-6 bg-[#f5eee7] rounded-2xl p-4 shadow-xl w-[200px]">
              <p className="text-xs uppercase tracking-widest text-[#8b5e3c]">
                Creative Developer DNA
              </p>

              <h3 className="text-lg font-bold mt-2">
                Modern UI + Full Stack Development
              </h3>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section
        id="about"
        className="px-8 lg:px-20 py-20 bg-[#efe3d6] rounded-t-[60px]"
      >
        <div className="max-w-6xl mx-auto grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <p className="uppercase tracking-[5px] text-[#8b5e3c] font-semibold mb-4">
              About Me
            </p>

            <h2 className="text-4xl md:text-5xl font-bold leading-tight mb-6">
              Passionate about creating modern and interactive web experiences.
            </h2>

            <p className="text-lg leading-relaxed text-[#4b3d31]">
              I am a MERN Stack Developer focused on building responsive,
              scalable, and visually engaging web applications. I enjoy turning
              ideas into clean and functional digital experiences.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-6">
            <div className="bg-white rounded-3xl p-8 shadow-md hover:-translate-y-2 transition-all duration-300">
              <h3 className="text-4xl font-bold mb-3">React</h3>
              <p>Modern frontend development with interactive UI.</p>
            </div>

            <div className="bg-white rounded-3xl p-8 shadow-md hover:-translate-y-2 transition-all duration-300">
              <h3 className="text-4xl font-bold mb-3">Node</h3>
              <p>Backend APIs and scalable server-side applications.</p>
            </div>

            <div className="bg-white rounded-3xl p-8 shadow-md hover:-translate-y-2 transition-all duration-300">
              <h3 className="text-4xl font-bold mb-3">MongoDB</h3>
              <p>Database management and cloud-based storage systems.</p>
            </div>

            <div className="bg-white rounded-3xl p-8 shadow-md hover:-translate-y-2 transition-all duration-300">
              <h3 className="text-4xl font-bold mb-3">UI/UX</h3>
              <p>Clean interfaces with smooth and modern experiences.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
