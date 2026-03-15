import React, { useState, useRef, useEffect } from 'react';
import { ArrowLeft, Heart, Spade, Club, Diamond, ChevronRight, BookOpen, Gamepad2, ShieldAlert, Activity, Target, Volume2, VolumeX } from 'lucide-react';
import { motion } from 'motion/react';

// Visa Status Component
const VisaStatus = () => {
  const [days, setDays] = useState(3);
  const [hours, setHours] = useState(14);
  const [minutes, setMinutes] = useState(22);
  const [seconds, setSeconds] = useState(59);

  const handlePress = () => {
    setSeconds((prev) => {
      if (prev > 0) return prev - 1;
      setMinutes((m) => {
        if (m > 0) return m - 1;
        setHours((h) => {
          if (h > 0) return h - 1;
          setDays((d) => (d > 0 ? d - 1 : 0));
          return 23;
        });
        return 59;
      });
      return 59;
    });
  };

  return (
    <button 
      onClick={handlePress}
      className="glass rounded-xl p-3 border-l-4 border-l-red-500 neon-glow-red hover:bg-white/10 transition-all active:scale-95 cursor-pointer text-left"
    >
      <div className="flex items-center justify-between mb-1">
        <span className="text-[10px] font-mono uppercase tracking-widest text-red-500 font-bold flex items-center gap-1">
          <ShieldAlert size={10} /> VISA STATUS: CRITICAL
        </span>
        <Activity size={10} className="text-red-500 animate-pulse" />
      </div>
      <div className="flex gap-2 items-end">
        <div>
          <span className="text-2xl font-display font-bold">{days}</span>
          <span className="text-[8px] font-mono opacity-50 ml-0.5">DAYS</span>
        </div>
        <div className="text-lg font-display font-bold opacity-30">:</div>
        <div>
          <span className="text-lg font-display font-bold">{hours.toString().padStart(2, '0')}</span>
          <span className="text-[8px] font-mono opacity-50 ml-0.5">HRS</span>
        </div>
        <div className="text-lg font-display font-bold opacity-30">:</div>
        <div>
          <span className="text-lg font-display font-bold">{minutes.toString().padStart(2, '0')}</span>
          <span className="text-[8px] font-mono opacity-50 ml-0.5">MIN</span>
        </div>
        <div className="text-lg font-display font-bold opacity-30">:</div>
        <div>
          <span className="text-lg font-display font-bold text-red-400">{seconds.toString().padStart(2, '0')}</span>
          <span className="text-[8px] font-mono opacity-50 ml-0.5">SEC</span>
        </div>
      </div>
    </button>
  );
};

const GameTypeCard = ({ 
  suit: SuitIcon, 
  title, 
  category, 
  description, 
  colorClass, 
  image
}: { 
  suit: any, 
  title: string, 
  category: string, 
  description: string, 
  colorClass: string,
  image: string
}) => (
  <motion.div 
    whileHover={{ y: -15 }}
    className="group relative overflow-hidden rounded-xl cursor-pointer h-96"
  >
    <img 
      src={image} 
      alt={title}
      className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 grayscale group-hover:grayscale-0"
      referrerPolicy="no-referrer"
    />
    
    {/* Gradient Overlay */}
    <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent group-hover:via-black/60 transition-all" />
    
    {/* Card Icon & Badge */}
    <div className="absolute top-4 right-4">
      <motion.div 
        whileHover={{ rotate: 20, scale: 1.2 }}
        className={`w-12 h-12 rounded-full border-2 flex items-center justify-center ${colorClass} border-current`}
      >
        <SuitIcon size={28} />
      </motion.div>
    </div>
    
    {/* Content */}
    <div className="absolute inset-0 flex flex-col justify-end p-6">
      <div className="text-xs font-mono uppercase tracking-[0.2em] opacity-70 mb-2">{category}</div>
      <h3 className="text-3xl font-black uppercase tracking-tighter mb-3">{title}</h3>
      <p className="text-sm opacity-80 leading-relaxed group-hover:opacity-100 transition-opacity">{description}</p>
    </div>

    {/* Neon Border on Hover */}
    <motion.div 
      initial={{ opacity: 0 }}
      whileHover={{ opacity: 1 }}
      className={`absolute inset-0 rounded-xl pointer-events-none border-2 ${colorClass === 'text-red-500' ? 'border-red-500/50 shadow-lg shadow-red-600/50' : colorClass === 'text-blue-400' ? 'border-blue-400/50 shadow-lg shadow-blue-500/50' : 'border-white/30'}`}
    />
  </motion.div>
);

const CharacterCard = ({ name, stats, image }: { name: string, stats: number[], image?: string }) => (
  <motion.div 
    whileHover={{ y: -5 }}
    className="glass rounded-xl overflow-hidden border border-white/10 hover:border-red-500/30 transition-all group"
  >
    <div className="aspect-square bg-gradient-to-br from-red-900/20 to-black relative overflow-hidden">
      {image ? (
        <img 
          src={image} 
          alt={name}
          className="w-full h-full object-cover opacity-60 group-hover:opacity-100 group-hover:scale-110 transition-all"
          onError={(e) => { e.currentTarget.style.display = 'none'; }}
        />
      ) : (
        <div className="w-full h-full flex items-center justify-center text-4xl">👤</div>
      )}
    </div>
    <div className="p-3">
      <h4 className="font-black text-sm uppercase tracking-tighter mb-2">{name}</h4>
      <div className="grid grid-cols-4 gap-1 text-[8px]">
        {['ATK', 'DEF', 'SPD', 'INT'].map((stat, i) => (
          <div key={i} className="text-center">
            <div className="text-red-500 font-bold">{stats[i]}</div>
            <div className="text-white/40">{stat}</div>
          </div>
        ))}
      </div>
    </div>
  </motion.div>
);

const ChallengeItem = ({ id, title, difficulty, active, onClick }: { id: string, title: string, difficulty: string, active: boolean, onClick: () => void }) => (
  <motion.div 
    whileHover={{ x: 5 }}
    onClick={onClick}
    className={`p-4 rounded-lg border transition-all cursor-pointer ${active ? 'bg-red-500/20 border-red-500/50' : 'glass border-white/10 hover:border-red-500/30'}`}
  >
    <div className="flex items-center justify-between">
      <div>
        <div className="text-[9px] font-mono text-red-500 font-bold">#{id}</div>
        <div className="font-black text-sm uppercase tracking-tighter text-white">{title}</div>
      </div>
      <div className="text-right">
        <div className="text-[9px] opacity-60">{difficulty}</div>
        {active && <div className="w-2 h-2 rounded-full bg-red-500 animate-pulse mt-2" />}
      </div>
    </div>
  </motion.div>
);

export default function Games({ onBack }: { onBack: () => void }) {
  const [activeChallenge, setActiveChallenge] = useState('01');
  const [isMuted, setIsMuted] = useState(true);
  const videoRef = useRef<HTMLVideoElement>(null);

  const toggleMusic = () => {
    if (videoRef.current) {
      videoRef.current.muted = !isMuted;
      setIsMuted(!isMuted);
    }
  };

  return (
    <div className="min-h-screen bg-black text-white font-sans selection:bg-red-600 selection:text-white overflow-x-hidden relative">
      {/* Technical Grid Overlay */}
      <div className="absolute inset-0 pointer-events-none z-40 opacity-20 overflow-hidden">
        <div className="absolute inset-0" style={{ backgroundImage: 'radial-gradient(circle, #ffffff 1px, transparent 1px)', backgroundSize: '40px 40px' }} />
        <div className="absolute top-0 left-0 w-full h-[1px] bg-white/10" style={{ top: '10%' }} />
        <div className="absolute top-0 left-0 w-full h-[1px] bg-white/10" style={{ top: '90%' }} />
        <div className="absolute top-0 left-0 w-[1px] h-full bg-white/10" style={{ left: '5%' }} />
        <div className="absolute top-0 left-0 w-[1px] h-full bg-white/10" style={{ left: '95%' }} />
      </div>

      <div className="relative z-10 flex w-full min-w-0">
        {/* Main Content */}
        <main className="flex-1">
          {/* Header */}
          <nav className="border-b border-white/10 backdrop-blur-3xl bg-black/40 sticky top-0 z-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex justify-between items-center">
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
                <h1 className="text-3xl font-display font-black text-white tracking-tighter uppercase">
                  Welcome to <span className="text-red-500">Borderland</span>
                </h1>
                <p className="text-[10px] font-mono uppercase tracking-[0.2em] opacity-60 mt-2">Every Game Has a Price</p>
              </motion.div>
            </div>
          </nav>

          {/* Hero Section */}
          <div className="relative min-h-[400px] flex items-center justify-center overflow-hidden border-b border-white/10">
            {/* Background Video */}
            <video 
              ref={videoRef}
              autoPlay 
              muted 
              loop 
              playsInline
              className="absolute inset-0 w-full h-full object-cover opacity-40"
            >
              <source src="/borderlandbg.mp4" type="video/mp4" />
            </video>
            
            {/* Music Control Button */}
            <button
              onClick={toggleMusic}
              className="absolute top-4 left-4 z-20 p-3 rounded-full bg-black/50 backdrop-blur-md border border-white/20 hover:bg-black/70 transition-all group"
              title={isMuted ? "Unmute Video Audio" : "Mute Video Audio"}
            >
              {isMuted ? (
                <VolumeX size={20} className="text-white/60 group-hover:text-white" />
              ) : (
                <Volume2 size={20} className="text-red-500 group-hover:text-red-400" />
              )}
            </button>
            
            {/* Fallback Image if video fails */}
            <img 
              src="https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?auto=format&fit=crop&w=1600&q=80" 
              alt="Borderland"
              className="absolute inset-0 w-full h-full object-cover opacity-30"
              referrerPolicy="no-referrer"
              style={{ display: 'none' }}
            />
            
            {/* Gradient Overlay */}
            <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/60 to-black" />
            
            {/* Content */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="relative z-10 text-center max-w-4xl px-4 sm:px-6 lg:px-8"
            >
              <h2 className="text-6xl md:text-7xl font-display font-bold leading-[0.85] tracking-tighter uppercase">
                Welcome to <br />
                <span className="text-red-500">Borderland</span> <br />
                <span className="text-3xl md:text-4xl opacity-80 mt-4 block">— Every Game Has a Price</span>
              </h2>
              
              <div className="flex items-center justify-center gap-6 mt-12">
                <button 
                  className="bg-blue-500 hover:bg-blue-600 px-10 py-5 rounded-full text-black flex items-center gap-3 group hover:scale-105 transition-all font-bold shadow-lg shadow-blue-500/50"
                >
                  <Target size={18} />
                  <span className="text-xs uppercase tracking-[0.2em]">Join the Game</span>
                </button>
              </div>
            </motion.div>
          </div>

          {/* Game Type Cards */}
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
            <div className="mb-16">
              <div className="flex items-center gap-3 mb-6">
                <div className="h-[1px] w-12 bg-red-500" />
                <span className="text-[10px] font-mono uppercase tracking-[0.4em] text-red-500 font-bold">Game Types</span>
              </div>
              <h2 className="text-5xl md:text-6xl font-display font-bold leading-tight tracking-tighter uppercase">
                Choose Your <br />
                <span className="text-red-500">Challenge</span>
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              <GameTypeCard 
                suit={Heart}
                title="Hearts"
                category="Psychological"
                description="Games of betrayal and trust. Players are forced to play with others' lives."
                colorClass="text-red-500"
                image="https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=600&q=80"
              />
              <GameTypeCard 
                suit={Spade}
                title="Spades"
                category="Physical"
                description="Games of endurance and strength. Survival depends on physical prowess."
                colorClass="text-white"
                image="https://images.unsplash.com/photo-1533107862482-0e6974b06ec4?auto=format&fit=crop&w=600&q=80"
              />
              <GameTypeCard 
                suit={Club}
                title="Clubs"
                category="Teamwork"
                description="Games of cooperation and balance. Success requires collective effort."
                colorClass="text-blue-400"
                image="https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?auto=format&fit=crop&w=600&q=80"
              />
              <GameTypeCard 
                suit={Diamond}
                title="Diamonds"
                category="Intellectual"
                description="Games of logic and strategy. Victory is achieved through sharp wit."
                colorClass="text-red-500"
                image="https://images.unsplash.com/photo-1509228468518-180dd4864904?auto=format&fit=crop&w=600&q=80"
              />
            </div>
          </div>
        </main>

        {/* Sidebar Panel */}
        <aside className="w-80 border-l border-white/10 bg-black/40 backdrop-blur-3xl flex flex-col overflow-y-auto hidden xl:flex z-10">
          <div className="p-8 flex flex-col gap-10">
            
            {/* Visa Status Widget */}
            <VisaStatus />

            {/* Game Types Header */}
            <section>
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-[10px] uppercase tracking-[0.3em] font-bold opacity-50">Game Type Analysis</h3>
                <ChevronRight size={14} className="opacity-30" />
              </div>
              <div className="grid grid-cols-4 gap-2">
                {[Heart, Spade, Club, Diamond].map((Icon, i) => (
                  <motion.div 
                    key={i} 
                    whileHover={{ scale: 1.1, rotate: 5 }}
                    className="aspect-square glass rounded-lg flex items-center justify-center hover:bg-white/10 cursor-pointer transition-all border-white/5"
                  >
                    <Icon size={18} className={i % 2 === 0 ? 'text-red-500' : 'text-blue-400'} />
                  </motion.div>
                ))}
              </div>
            </section>

            {/* Survival Strategy Guide */}
            <section>
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-[10px] uppercase tracking-[0.3em] font-bold opacity-50">Survival Strategy Guide</h3>
                <BookOpen size={14} className="opacity-30" />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <CharacterCard 
                  name="Chishiya" 
                  stats={[95, 20, 100, 10]} 
                  image="/chischiya.jpg"
                />
                <CharacterCard 
                  name="Usagi" 
                  stats={[40, 95, 60, 80]} 
                  image="/uzagi.jpg"
                />
                <CharacterCard 
                  name="Arisu" 
                  stats={[90, 40, 95, 30]} 
                  image="/arisu.jpg"
                />
                <CharacterCard 
                  name="Kuina" 
                  stats={[30, 90, 50, 95]} 
                  image="/kuina.jpg"
                />
              </div>
            </section>

            {/* Game Challenges */}
            <section>
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-[10px] uppercase tracking-[0.3em] font-bold opacity-50">Active Challenges</h3>
                <Gamepad2 size={14} className="opacity-30" />
              </div>
              
              <div className="rounded-xl overflow-hidden mb-4 relative h-36 group cursor-pointer">
                <img 
                  src="https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?auto=format&fit=crop&w=400&q=80&grayscale=true" 
                  alt="Challenge" 
                  className="w-full h-full object-cover opacity-60 group-hover:scale-110 transition-transform duration-700"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />
                <div className="absolute bottom-3 left-3">
                  <div className="flex items-center gap-2 mb-1">
                    <div className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
                    <span className="text-[8px] font-mono text-red-500 font-bold uppercase tracking-widest">Active Arena</span>
                  </div>
                  <p className="text-[11px] font-bold uppercase tracking-widest">Shibuya District</p>
                </div>
              </div>

              <div className="flex flex-col gap-2">
                <ChallengeItem id="01" title="Tag" difficulty="5 of Spades" active={activeChallenge === '01'} onClick={() => setActiveChallenge('01')} />
                <ChallengeItem id="02" title="Hide and Seek" difficulty="7 of Hearts" active={activeChallenge === '02'} onClick={() => setActiveChallenge('02')} />
                <ChallengeItem id="03" title="Distance" difficulty="4 of Clubs" active={activeChallenge === '03'} onClick={() => setActiveChallenge('03')} />
                <ChallengeItem id="04" title="Witch Hunt" difficulty="J of Hearts" active={activeChallenge === '04'} onClick={() => setActiveChallenge('04')} />
              </div>
              
              <button className="w-full mt-6 py-3 bg-red-600/10 border border-red-500/20 rounded-lg text-[10px] uppercase tracking-widest font-bold hover:bg-red-500/20 transition-all text-red-500">
                Select More
              </button>
            </section>
          </div>
        </aside>
      </div>
    </div>
  );
}
