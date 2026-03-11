import React, { useState } from 'react';
import { SnakeGame } from './components/SnakeGame';
import { MusicPlayer } from './components/MusicPlayer';
import { motion } from 'motion/react';
import { Gamepad2, Music, Zap, Terminal } from 'lucide-react';

export default function App() {
  const [score, setScore] = useState(0);

  return (
    <div className="min-h-screen bg-[#000] flex flex-col items-center justify-center p-4 relative overflow-hidden selection:bg-neon-magenta selection:text-black">
      {/* Background Decorative Elements */}
      <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-neon-cyan/5 rounded-full blur-[150px] animate-pulse" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-neon-magenta/5 rounded-full blur-[150px] animate-pulse" />
      <div className="scanline" />
      <div className="noise" />
      
      {/* HUD Corners */}
      <div className="fixed top-8 left-8 z-20 pointer-events-none hidden md:block">
        <div className="flex flex-col gap-1 font-mono text-[10px] text-white/30 uppercase tracking-widest">
          <div className="flex items-center gap-2">
            <div className="w-1 h-1 bg-neon-cyan" />
            <span>LOC: 52.5200° N, 13.4050° E</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-1 h-1 bg-neon-magenta" />
            <span>NET: ENCRYPTED_TUNNEL_04</span>
          </div>
        </div>
      </div>

      <div className="fixed top-8 right-8 z-20 pointer-events-none hidden md:block">
        <div className="flex flex-col items-end gap-1 font-mono text-[10px] text-white/30 uppercase tracking-widest">
          <span>SYS_TIME: {new Date().toLocaleTimeString()}</span>
          <span className="text-neon-lime">STATUS: OPTIMAL</span>
        </div>
      </div>

      <motion.header 
        initial={{ y: -50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="mb-8 lg:mb-12 text-center z-10 w-full"
      >
        <div className="flex flex-col items-center justify-center gap-2 mb-4">
          <Zap className="text-neon-lime animate-pulse mb-2" size={32} />
          <h1 
            className="text-3xl sm:text-4xl md:text-6xl font-black tracking-tighter text-white italic uppercase glitch"
            data-text="MAEL sanke game"
          >
            MAEL <span className="text-neon-cyan neon-text-cyan">sanke</span> game
          </h1>
        </div>
        <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-4 text-white/40 text-[8px] sm:text-[10px] uppercase tracking-[0.4em] sm:tracking-[0.8em] font-bold px-4">
          <span className="flex items-center gap-1"><Terminal size={12} /> SYSTEM_ACTIVE</span>
          <div className="w-1 h-1 bg-neon-magenta rounded-full animate-ping" />
          <span>ENCRYPTED_BEATS</span>
        </div>
      </motion.header>

      <main className="flex flex-col lg:flex-row items-center lg:items-start justify-center gap-8 lg:gap-16 z-10 w-full max-w-7xl">
        {/* Left Side: Stats/Info (Desktop) */}
        <motion.div 
          initial={{ x: -100, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ delay: 0.2, type: 'spring' }}
          className="hidden lg:flex flex-col gap-8 w-72"
        >
          <div className="p-8 bg-white/[0.02] border-l-4 border-neon-cyan backdrop-blur-md">
            <div className="flex items-center gap-3 mb-6 text-neon-cyan">
              <Gamepad2 size={24} />
              <h3 className="text-lg font-black uppercase tracking-widest">INPUT_MAP</h3>
            </div>
            <ul className="text-sm text-white/50 space-y-4 font-mono">
              <li className="flex justify-between border-b border-white/5 pb-2">
                <span className="text-neon-magenta">DIR_VEC</span> 
                <span className="text-white bg-white/10 px-2">ARROWS</span>
              </li>
              <li className="flex justify-between border-b border-white/5 pb-2">
                <span className="text-neon-magenta">HALT_SYS</span> 
                <span className="text-white bg-white/10 px-2">SPACE</span>
              </li>
            </ul>
          </div>

          <div className="p-8 bg-white/[0.02] border-l-4 border-neon-magenta backdrop-blur-md">
            <div className="flex items-center gap-3 mb-6 text-neon-magenta">
              <Music size={24} />
              <h3 className="text-lg font-black uppercase tracking-widest">AUDIO_FEED</h3>
            </div>
            <p className="text-xs text-white/40 leading-relaxed font-mono uppercase">
              // DATA_STREAM_INCOMING<br/>
              // SYNCING_RHYTHM_TO_GRID<br/>
              // AVOID_BOUNDARY_COLLISION
            </p>
          </div>
        </motion.div>

        {/* Center: Game */}
        <motion.div 
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: 'spring', damping: 12 }}
          className="relative group w-full max-w-[400px] lg:max-w-none flex justify-center"
        >
          <div className="absolute -inset-4 bg-neon-cyan/20 blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 hidden lg:block" />
          <SnakeGame onScoreChange={setScore} />
        </motion.div>

        {/* Right Side: Music Player */}
        <motion.div 
          initial={{ x: 100, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ delay: 0.4, type: 'spring' }}
          className="w-full max-w-[400px] lg:max-w-md"
        >
          <MusicPlayer />
        </motion.div>
      </main>

      {/* Footer / Mobile Controls Info */}
      <footer className="mt-20 text-white/10 text-[10px] uppercase tracking-[1em] flex flex-col items-center gap-4">
        <div className="flex items-center gap-6">
          <span>CORE_V1.0.4</span>
          <div className="w-1 h-1 bg-white/10 rounded-full" />
          <span>NEURAL_NET_READY</span>
        </div>
        <span className="opacity-50">BY_AISTUDIO_CONSTRUCT</span>
      </footer>

      {/* Global Glitch Overlay */}
      <div className="pointer-events-none fixed inset-0 z-50 bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.1)_50%),linear-gradient(90deg,rgba(255,0,0,0.03),rgba(0,255,0,0.01),rgba(0,0,255,0.03))] bg-[length:100%_2px,3px_100%] opacity-50" />
    </div>
  );
}
