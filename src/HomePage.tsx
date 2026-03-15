import React from 'react';
import { LogOut, ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';

export default function HomePage({ onLogout }: { onLogout: () => void }) {
  const [isMounted, setIsMounted] = React.useState(false);

  React.useEffect(() => {
    setIsMounted(true);
    // Force layout recalculation
    window.dispatchEvent(new Event('resize'));
  }, []);

  if (!isMounted) return null;

  return (
    <div className="min-h-screen bg-black text-white font-sans selection:bg-red-600 selection:text-white overflow-hidden relative w-full">
      {/* Technical Grid Overlay */}
      <div className="absolute inset-0 pointer-events-none z-40 opacity-20 overflow-hidden">
        <div className="absolute inset-0" style={{ backgroundImage: 'radial-gradient(circle, #ffffff 1px, transparent 1px)', backgroundSize: '40px 40px' }} />
        <div className="absolute top-0 left-0 w-full h-[1px] bg-white/10" style={{ top: '10%' }} />
        <div className="absolute top-0 left-0 w-full h-[1px] bg-white/10" style={{ top: '90%' }} />
        <div className="absolute top-0 left-0 w-[1px] h-full bg-white/10" style={{ left: '5%' }} />
        <div className="absolute top-0 left-0 w-[1px] h-full bg-white/10" style={{ left: '95%' }} />
      </div>

      <div className="relative z-10 w-full min-w-0 flex-1">
        {/* Header */}
        <nav className="border-b border-white/10 backdrop-blur-3xl bg-black/40 sticky top-0 z-50 w-full">
          <div className="w-full px-8 py-6 flex justify-between items-center max-w-7xl mx-auto">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="flex flex-col"
            >
              <h1 className="text-4xl font-display font-black text-white tracking-tighter uppercase">
                Welcome to <span className="text-red-500">Anthroblox</span>
              </h1>
              <p className="text-[10px] font-mono uppercase tracking-[0.2em] opacity-60 mt-2">Meet Your Team</p>
            </motion.div>

            <button
              onClick={onLogout}
              className="flex items-center gap-2 bg-red-600 hover:bg-red-700 text-white px-8 py-3 rounded-lg font-bold transition-all neon-glow-red active:translate-y-1"
            >
              <LogOut size={20} />
              Logout
            </button>
          </div>
        </nav>

        {/* Navigation Tabs */}
        <div className="border-b border-white/10 backdrop-blur-3xl bg-black/40 w-full">
          <div className="w-full px-8 py-4 flex gap-12 items-center max-w-7xl mx-auto">
            <div className="text-[10px] uppercase tracking-[0.3em] font-bold pb-4 text-red-500 relative">
              Home
              <motion.div className="absolute bottom-0 left-0 right-0 h-0.5 bg-red-500" />
            </div>
            <a
              href="/about"
              className="text-[10px] uppercase tracking-[0.3em] font-bold transition-all pb-4 text-white/60 hover:text-red-500"
            >
              About
            </a>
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
        <div className="w-full px-8 py-24 max-w-7xl mx-auto">
          <motion.div
            key="home"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
          >
            <div className="mb-16">
              <div className="flex items-center gap-3 mb-6">
                <div className="h-[1px] w-12 bg-red-500" />
                <span className="text-[10px] font-mono uppercase tracking-[0.4em] text-red-500 font-bold">Our Amazing Team</span>
              </div>
              <h2 className="text-5xl md:text-6xl font-display font-bold leading-tight tracking-tighter uppercase">
                Meet the <br />
                <span className="text-red-500">Players</span>
              </h2>
            </div>

            {/* 3 Team Members Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {/* Ricky 'Gwapo' Acuyong */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                whileHover={{ y: -10 }}
                className="group cursor-pointer h-full"
              >
                <div className="bg-gradient-to-br from-red-900/40 to-black border border-red-500/30 rounded-xl overflow-hidden backdrop-blur-xl hover:border-red-500/60 transition-all shadow-2xl h-full flex flex-col">
                  <div className="aspect-square relative overflow-hidden flex-shrink-0">
                    <img 
                      src="/ricky.jpg" 
                      alt="Ricky 'Gwapo' Acuyong" 
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-60" />
                    <div className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full animate-pulse" />
                  </div>
                  <div className="p-6 space-y-3 flex-grow flex flex-col justify-center">
                    <h3 className="text-xl font-display font-bold text-white uppercase tracking-wider">Ricky 'Gwapo' Acuyong</h3>
                    <p className="text-[10px] font-mono text-red-500 uppercase tracking-widest">Project Lead / Full-Stack Developer</p>
                    <p className="text-xs text-white/60 leading-relaxed">The visionary behind the project, leading development and architecture.</p>
                  </div>
                </div>
              </motion.div>

              {/* Eliaza Belgira */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                whileHover={{ y: -10 }}
                className="group cursor-pointer h-full"
              >
                <div className="bg-gradient-to-br from-blue-900/40 to-black border border-blue-500/30 rounded-xl overflow-hidden backdrop-blur-xl hover:border-blue-500/60 transition-all shadow-2xl h-full flex flex-col">
                  <div className="aspect-square relative overflow-hidden flex-shrink-0">
                    <img 
                      src="/eliaza.jpg" 
                      alt="Eliaza Belgira" 
                      className="w-full h-full object-cover object-top group-hover:scale-110 transition-transform duration-300"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-60" />
                    <div className="absolute top-2 right-2 w-2 h-2 bg-blue-500 rounded-full animate-pulse" />
                  </div>
                  <div className="p-6 space-y-3 flex-grow flex flex-col justify-center">
                    <h3 className="text-xl font-display font-bold text-white uppercase tracking-wider">Eliaza Belgira</h3>
                    <p className="text-[10px] font-mono text-blue-400 uppercase tracking-widest">UI/UX Designer / Front-End Developer</p>
                    <p className="text-xs text-white/60 leading-relaxed">Crafting beautiful interfaces and bringing designs to life.</p>
                  </div>
                </div>
              </motion.div>

              {/* Diana Reyes */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                whileHover={{ y: -10 }}
                className="group cursor-pointer h-full"
              >
                <div className="bg-gradient-to-br from-green-900/40 to-black border border-green-500/30 rounded-xl overflow-hidden backdrop-blur-xl hover:border-green-500/60 transition-all shadow-2xl h-full flex flex-col">
                  <div className="aspect-square relative overflow-hidden flex-shrink-0">
                    <img 
                      src="/diana.jpg" 
                      alt="Diana Reyes" 
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-60" />
                    <div className="absolute top-2 right-2 w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                  </div>
                  <div className="p-6 space-y-3 flex-grow flex flex-col justify-center">
                    <h3 className="text-xl font-display font-bold text-white uppercase tracking-wider">Diana Reyes</h3>
                    <p className="text-[10px] font-mono text-green-400 uppercase tracking-widest">Content Creator / Researcher</p>
                    <p className="text-xs text-white/60 leading-relaxed">Creating compelling content and thorough research for the project.</p>
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>

      <style>{`
        .neon-glow-red {
          box-shadow: 0 0 20px rgba(239, 68, 68, 0.5), inset 0 0 20px rgba(239, 68, 68, 0.1);
        }
        .neon-glow-red:hover {
          box-shadow: 0 0 30px rgba(239, 68, 68, 0.8), inset 0 0 20px rgba(239, 68, 68, 0.2);
        }
      `}</style>
    </div>
  );
}
