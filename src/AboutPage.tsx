import React from 'react';
import { ArrowLeft } from 'lucide-react';
import { motion } from 'motion/react';

export default function AboutPage({ onBack }: { onBack: () => void }) {
  return (
    <div className="min-h-screen bg-black text-white font-sans selection:bg-red-600 selection:text-white overflow-hidden relative">
      {/* Technical Grid Overlay */}
      <div className="absolute inset-0 pointer-events-none z-40 opacity-20 overflow-hidden">
        <div className="absolute inset-0" style={{ backgroundImage: 'radial-gradient(circle, #ffffff 1px, transparent 1px)', backgroundSize: '40px 40px' }} />
        <div className="absolute top-0 left-0 w-full h-[1px] bg-white/10" style={{ top: '10%' }} />
        <div className="absolute top-0 left-0 w-full h-[1px] bg-white/10" style={{ top: '90%' }} />
        <div className="absolute top-0 left-0 w-[1px] h-full bg-white/10" style={{ left: '5%' }} />
        <div className="absolute top-0 left-0 w-[1px] h-full bg-white/10" style={{ left: '95%' }} />
      </div>

      <div className="relative z-10">
        {/* Header */}
        <nav className="border-b border-white/10 backdrop-blur-3xl bg-black/40 sticky top-0 z-50">
          <div className="max-w-7xl mx-auto px-8 py-6 flex justify-between items-center">
            <button
              onClick={onBack}
              className="flex items-center gap-2 hover:text-red-500 transition-all text-white/60"
            >
              <ArrowLeft size={24} />
              <span className="text-[10px] font-mono uppercase tracking-widest">Back to Home</span>
            </button>
            
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="flex flex-col text-right"
            >
              <h1 className="text-4xl font-display font-black text-white tracking-tighter uppercase">
                About <span className="text-red-500">Us</span>
              </h1>
              <p className="text-[10px] font-mono uppercase tracking-[0.2em] opacity-60 mt-2">Our School & Team</p>
            </motion.div>
          </div>
        </nav>

        {/* Navigation Tabs */}
        <div className="border-b border-white/10 backdrop-blur-3xl bg-black/40">
          <div className="max-w-7xl mx-auto px-8 py-4 flex gap-12 items-center">
            <a
              href="/home"
              className="text-[10px] uppercase tracking-[0.3em] font-bold transition-all pb-4 text-white/60 hover:text-red-500"
            >
              Home
            </a>
            <div className="text-[10px] uppercase tracking-[0.3em] font-bold pb-4 text-red-500 relative">
              About
              <motion.div className="absolute bottom-0 left-0 right-0 h-0.5 bg-red-500" />
            </div>
            <motion.a
              href="/games"
              whileHover={{ scale: 1.15, textShadow: '0 0 20px rgba(239, 68, 68, 1)' }}
              whileTap={{ scale: 0.95 }}
              animate={{ boxShadow: ['0 0 20px rgba(239, 68, 68, 0.5)', '0 0 40px rgba(239, 68, 68, 0.8)', '0 0 20px rgba(239, 68, 68, 0.5)'] }}
              transition={{ boxShadow: { duration: 2, repeat: Infinity } }}
              className="text-sm uppercase tracking-[0.3em] font-black py-3 px-8 rounded-lg bg-gradient-to-r from-red-700 via-red-600 to-red-700 text-white border-2 border-red-500 hover:border-red-300 transition-all ml-auto neon-glow-red shadow-lg shadow-red-600/80 relative overflow-hidden group"
            >
              <motion.div className="absolute inset-0 bg-gradient-to-r from-transparent via-white to-transparent opacity-0 group-hover:opacity-20" />
              🎮 GAMES
            </motion.a>
          </div>
        </div>

        {/* Content */}
        <div className="max-w-7xl mx-auto px-8 py-24">
          {/* About Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="mb-16">
              <div className="flex items-center gap-3 mb-6">
                <div className="h-[1px] w-12 bg-red-500" />
                <span className="text-[10px] font-mono uppercase tracking-[0.4em] text-red-500 font-bold">Information</span>
              </div>
              <h2 className="text-5xl md:text-6xl font-display font-bold leading-tight tracking-tighter uppercase">
                About Our <br />
                <span className="text-red-500">School</span>
              </h2>
            </div>

            {/* Grid Layout */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start mb-16">
              {/* School Information */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2 }}
                className="space-y-8"
              >
                {/* Main About Text */}
                <div className="bg-gradient-to-br from-red-900/40 to-black border border-red-500/30 rounded-xl p-8 backdrop-blur-xl">
                  <h3 className="text-2xl font-display font-bold text-red-500 mb-6 uppercase tracking-wider">School Overview</h3>
                  <p className="text-white/80 text-sm leading-relaxed mb-6">
                    We are a dedicated team of students working on an innovative project that combines creativity, 
                    technology, and storytelling. Our school is committed to fostering excellence, collaboration, 
                    and innovation in all areas of education.
                  </p>
                  <p className="text-white/70 text-xs leading-relaxed">
                    This project represents months of hard work, planning, and dedication from our talented team members. 
                    We've applied our skills in web development, design, and project management to create something truly unique.
                  </p>
                </div>

                {/* Features */}
                <div className="space-y-4">
                  <h3 className="text-lg font-display font-bold text-red-500 uppercase tracking-wider">Our Values</h3>
                  
                  <div className="p-4 rounded-lg bg-gradient-to-r from-red-500/10 to-transparent border border-red-500/30 hover:border-red-500/60 transition-all">
                    <div className="flex items-start gap-4">
                      <span className="text-2xl">🎓</span>
                      <div>
                        <h4 className="font-bold text-white uppercase text-sm tracking-wide">Academic Excellence</h4>
                        <p className="text-white/60 text-xs mt-1">Committed to high-quality education and learning outcomes</p>
                      </div>
                    </div>
                  </div>

                  <div className="p-4 rounded-lg bg-gradient-to-r from-blue-500/10 to-transparent border border-blue-500/30 hover:border-blue-500/60 transition-all">
                    <div className="flex items-start gap-4">
                      <span className="text-2xl">🤝</span>
                      <div>
                        <h4 className="font-bold text-white uppercase text-sm tracking-wide">Teamwork & Collaboration</h4>
                        <p className="text-white/60 text-xs mt-1">Working together to achieve common goals and objectives</p>
                      </div>
                    </div>
                  </div>

                  <div className="p-4 rounded-lg bg-gradient-to-r from-cyan-500/10 to-transparent border border-cyan-500/30 hover:border-cyan-500/60 transition-all">
                    <div className="flex items-start gap-4">
                      <span className="text-2xl">💡</span>
                      <div>
                        <h4 className="font-bold text-white uppercase text-sm tracking-wide">Innovation & Creativity</h4>
                        <p className="text-white/60 text-xs mt-1">Always pushing boundaries and exploring new possibilities</p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Additional Info */}
                <div className="bg-gradient-to-br from-purple-900/40 to-black border border-purple-500/30 rounded-xl p-6 backdrop-blur-xl">
                  <h4 className="text-sm font-display font-bold text-purple-400 mb-4 uppercase tracking-wider">Quick Facts</h4>
                  <div className="space-y-3">
                    <div className="flex justify-between items-center">
                      <span className="text-white/60 text-xs">Team Members</span>
                      <span className="text-red-500 font-bold">3</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-white/60 text-xs">Project Duration</span>
                      <span className="text-blue-500 font-bold">Ongoing</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-white/60 text-xs">Status</span>
                      <span className="text-green-500 font-bold">Active Development</span>
                    </div>
                  </div>
                </div>
              </motion.div>

              {/* School Picture & Section */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3 }}
                className="space-y-8"
              >
                {/* School Image */}
                <div className="bg-gradient-to-br from-red-600/20 via-black to-blue-900/20 rounded-xl overflow-hidden shadow-2xl border border-red-500/30 group cursor-pointer hover:border-red-500/60 transition-all">
                  <div className="aspect-video flex items-center justify-center relative overflow-hidden">
                    <img 
                      src="/school.jpg" 
                      alt="School Building" 
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-40" />
                    <div className="absolute top-4 right-4 w-3 h-3 bg-red-500 rounded-full animate-pulse" />
                  </div>
                </div>

                {/* Mission Statement */}
                <div className="bg-gradient-to-br from-blue-900/40 to-black border border-blue-500/30 rounded-xl p-8 backdrop-blur-xl">
                  <h3 className="text-lg font-display font-bold text-blue-400 mb-6 uppercase tracking-wider">Our Mission</h3>
                  <p className="text-white/80 text-sm leading-relaxed mb-6">
                    To create an engaging, innovative platform that combines education with interactive entertainment, 
                    fostering student creativity and technical skills.
                  </p>
                  <hr className="border-blue-500/20 mb-6" />
                  <h4 className="text-sm font-bold text-blue-300 mb-3 uppercase tracking-wide">Vision</h4>
                  <p className="text-white/70 text-xs leading-relaxed">
                    To be recognized as a leading example of student innovation and digital excellence in our community.
                  </p>
                </div>

                {/* Contact Info */}
                <div className="bg-gradient-to-br from-green-900/40 to-black border border-green-500/30 rounded-xl p-8 backdrop-blur-xl">
                  <h3 className="text-lg font-display font-bold text-green-400 mb-6 uppercase tracking-wider">Get in Touch</h3>
                  <div className="space-y-4">
                    <div className="flex items-center gap-3">
                      <span className="text-xl">📧</span>
                      <p className="text-white/70 text-xs">301062.sjdmc@deped.gov.ph</p>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="text-xl">📍</span>
                      <p className="text-white/70 text-xs">Area E, Fatima V, City of San Jose Del Monte, Bulacan</p>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="text-xl">📱</span>
                      <p className="text-white/70 text-xs">(044) 815 0823</p>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>

            {/* Instructions */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="p-8 border border-red-500/30 rounded-xl bg-red-500/5 backdrop-blur-xl"
            >
              <p className="text-white/80 text-sm">
                💡 <strong className="text-red-500">To customize this page:</strong> Update the school information, add real images, 
                replace placeholder contact details with your actual school information.
              </p>
            </motion.div>
          </motion.div>
        </div>
      </div>

      <style>{`
        @keyframes slideInLeft {
          from {
            opacity: 0;
            transform: translateX(-20px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }
      `}</style>
    </div>
  );
}
