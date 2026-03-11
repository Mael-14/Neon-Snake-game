import React, { useState, useRef, useEffect } from 'react';
import { Play, Pause, SkipForward, SkipBack, Volume2, Music } from 'lucide-react';

interface Track {
  id: number;
  title: string;
  artist: string;
  url: string;
  cover: string;
}

const DUMMY_TRACKS: Track[] = [
  {
    id: 1,
    title: "Neon Horizon",
    artist: "SynthWave AI",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3",
    cover: "https://picsum.photos/seed/neon1/200/200"
  },
  {
    id: 2,
    title: "Cyber City",
    artist: "Digital Dreams",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3",
    cover: "https://picsum.photos/seed/neon2/200/200"
  },
  {
    id: 3,
    title: "Electric Pulse",
    artist: "Neural Beats",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3",
    cover: "https://picsum.photos/seed/neon3/200/200"
  }
];

export const MusicPlayer: React.FC = () => {
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const audioRef = useRef<HTMLAudioElement>(null);

  const currentTrack = DUMMY_TRACKS[currentTrackIndex];

  const togglePlay = () => {
    if (isPlaying) {
      audioRef.current?.pause();
    } else {
      audioRef.current?.play();
    }
    setIsPlaying(!isPlaying);
  };

  const skipForward = () => {
    setCurrentTrackIndex((prev) => (prev + 1) % DUMMY_TRACKS.length);
    setIsPlaying(true);
  };

  const skipBack = () => {
    setCurrentTrackIndex((prev) => (prev - 1 + DUMMY_TRACKS.length) % DUMMY_TRACKS.length);
    setIsPlaying(true);
  };

  useEffect(() => {
    if (isPlaying) {
      audioRef.current?.play();
    }
  }, [currentTrackIndex]);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const updateProgress = () => {
      const p = (audio.currentTime / audio.duration) * 100;
      setProgress(p || 0);
    };

    audio.addEventListener('timeupdate', updateProgress);
    audio.addEventListener('ended', skipForward);
    return () => {
      audio.removeEventListener('timeupdate', updateProgress);
      audio.removeEventListener('ended', skipForward);
    };
  }, []);

  return (
    <div className="w-full max-w-md bg-white/[0.02] backdrop-blur-2xl border border-white/10 tech-border p-4 sm:p-8 neon-shadow-cyan relative overflow-hidden">
      <div className="absolute top-0 right-0 w-16 h-16 bg-neon-cyan/5 rotate-45 translate-x-8 -translate-y-8" />
      <div className="absolute bottom-0 left-0 w-16 h-16 bg-neon-magenta/5 rotate-45 -translate-x-8 translate-y-8" />
      <audio ref={audioRef} src={currentTrack.url} />
      
      <div className="flex flex-col gap-6 sm:gap-8">
        <div className="flex flex-col sm:flex-row items-center sm:items-start gap-6 sm:gap-8">
          <div className="relative group shrink-0">
            <div className="absolute -inset-1 bg-neon-magenta opacity-30 blur-sm group-hover:opacity-100 transition-opacity" />
            <img 
              src={currentTrack.cover} 
              alt={currentTrack.title}
              className={`w-24 h-24 sm:w-28 sm:h-28 rounded-none object-cover transition-all duration-500 grayscale hover:grayscale-0 ${isPlaying ? 'scale-105' : ''}`}
              referrerPolicy="no-referrer"
            />
            <div className="absolute bottom-0 left-0 bg-black/80 text-[8px] font-mono px-1 py-0.5 text-neon-cyan border-t border-r border-white/10">
              ID: {currentTrack.id.toString().padStart(3, '0')}
            </div>
          </div>

          <div className="flex-1 min-w-0 text-center sm:text-left w-full">
            <div className="flex items-center justify-center sm:justify-start gap-2 mb-1">
              <div className="w-1 h-1 bg-neon-lime rounded-full animate-pulse" />
              <span className="text-[8px] font-mono text-white/30 uppercase tracking-[0.2em]">Live_Stream_Active</span>
            </div>
            <h3 className="text-xl sm:text-2xl font-black text-white truncate uppercase tracking-tighter italic glitch" data-text={currentTrack.title}>
              {currentTrack.title}
            </h3>
            <p className="text-neon-magenta text-[10px] sm:text-xs font-bold uppercase tracking-[0.3em] mt-1 opacity-60">
              {currentTrack.artist}
            </p>
            
            <div className="mt-4 sm:mt-6 flex items-center justify-center sm:justify-start gap-6">
              <button onClick={skipBack} className="text-white/30 hover:text-neon-cyan transition-colors">
                <SkipBack size={18} />
              </button>
              <button 
                onClick={togglePlay}
                className="w-12 h-12 sm:w-14 sm:h-14 bg-neon-cyan text-black flex items-center justify-center hover:bg-white transition-colors neon-shadow-cyan"
              >
                {isPlaying ? <Pause size={24} fill="black" /> : <Play size={24} fill="black" className="ml-1" />}
              </button>
              <button onClick={skipForward} className="text-white/30 hover:text-neon-cyan transition-colors">
                <SkipForward size={18} />
              </button>
            </div>
          </div>
        </div>

        <div className="space-y-4">
          <div className="grid grid-cols-3 gap-2 sm:gap-4 font-mono text-[7px] sm:text-[8px] text-white/20 uppercase tracking-widest border-y border-white/5 py-2">
            <div className="flex flex-col">
              <span>Bitrate</span>
              <span className="text-white/60">320kbps</span>
            </div>
            <div className="flex flex-col items-center">
              <span>Format</span>
              <span className="text-white/60">MPEG-3</span>
            </div>
            <div className="flex flex-col items-end">
              <span>Sample</span>
              <span className="text-white/60">44.1kHz</span>
            </div>
          </div>

          <div className="space-y-2">
            <div className="flex justify-between text-[10px] font-mono text-white/20 uppercase tracking-widest">
              <span>Signal_Strength</span>
              <span>{isPlaying ? 'Streaming' : 'Buffered'}</span>
            </div>
            <div className="h-1 w-full bg-white/5 rounded-none overflow-hidden">
              <div 
                className="h-full bg-neon-cyan shadow-[0_0_10px_#00f3ff] transition-all duration-300 ease-linear"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>
          <div className="flex justify-between items-center">
             <div className="flex gap-1 items-end h-4">
               {[...Array(12)].map((_, i) => (
                 <div 
                   key={i} 
                   className={`w-1 ${isPlaying ? 'bg-neon-lime' : 'bg-white/10'}`} 
                   style={{ 
                     height: isPlaying ? `${Math.random() * 100}%` : '20%',
                     transition: 'height 0.1s ease-in-out',
                     animation: isPlaying ? `pulse ${0.5 + Math.random()}s infinite` : 'none'
                   }} 
                 />
               ))}
             </div>
             <div className="flex items-center gap-2">
               <span className="text-[8px] font-mono text-white/20 uppercase">Freq_Sync</span>
               <Music size={14} className={`text-neon-magenta ${isPlaying ? 'animate-spin-slow' : 'opacity-20'}`} />
             </div>
          </div>
        </div>
      </div>
    </div>
  );
};
