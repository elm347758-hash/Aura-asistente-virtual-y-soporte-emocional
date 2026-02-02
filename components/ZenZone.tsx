
import React, { useState, useEffect, useRef } from 'react';
import { playFx } from '../utils/sounds';

interface SoundOption {
  id: string;
  label: string;
  icon: string;
  url: string;
  color: string;
}

const ZenZone: React.FC = () => {
  const [stage, setStage] = useState<'Inhala' | 'Mantén' | 'Exhala'>('Inhala');
  const [counter, setCounter] = useState(4);
  const [isActive, setIsActive] = useState(false);
  const [visualMode, setVisualMode] = useState(false); // New Visual Focus Mode
  const [selectedSound, setSelectedSound] = useState<string | null>(null);
  const [isAudioPlaying, setIsAudioPlaying] = useState(false);
  
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const soundOptions: SoundOption[] = [
    { 
      id: 'forest', label: 'Bosque', icon: 'fa-leaf', 
      url: 'https://assets.mixkit.co/music/preview/mixkit-forest-ambience-loop-471.mp3', color: 'bg-emerald-500/20 text-emerald-400' 
    },
    { 
      id: 'rain', label: 'Lluvia', icon: 'fa-cloud-showers-heavy', 
      url: 'https://assets.mixkit.co/active_debug/sounds/2437/2437-preview.mp3', color: 'bg-blue-500/20 text-blue-400' 
    },
    { 
      id: 'zen', label: 'Templo', icon: 'fa-om', 
      url: 'https://assets.mixkit.co/music/preview/mixkit-zen-meditation-atmosphere-loop-131.mp3', color: 'bg-violet-500/20 text-violet-400' 
    },
    { 
      id: 'ocean', label: 'Océano', icon: 'fa-water', 
      url: 'https://assets.mixkit.co/active_debug/sounds/1221/1221-preview.mp3', color: 'bg-cyan-500/20 text-cyan-400' 
    },
    { 
      id: 'fire', label: 'Fuego', icon: 'fa-fire', 
      url: 'https://assets.mixkit.co/active_debug/sounds/1283/1283-preview.mp3', color: 'bg-orange-500/20 text-orange-400' 
    },
    { 
      id: 'space', label: 'Cosmos', icon: 'fa-user-astronaut', 
      url: 'https://assets.mixkit.co/active_debug/sounds/99/99-preview.mp3', color: 'bg-indigo-500/20 text-indigo-400' 
    },
  ];

  useEffect(() => {
    if (!isActive) return;
    const timer = setInterval(() => {
      setCounter((prev) => {
        if (prev <= 1) {
          if (stage === 'Inhala') { setStage('Mantén'); return 4; } 
          else if (stage === 'Mantén') { setStage('Exhala'); return 4; } 
          else { setStage('Inhala'); return 4; }
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [isActive, stage]);

  const toggleSound = (sound: SoundOption) => {
    playFx('click');
    if (selectedSound === sound.id) {
      if (audioRef.current) {
        if (isAudioPlaying) { audioRef.current.pause(); setIsAudioPlaying(false); } 
        else { audioRef.current.play(); setIsAudioPlaying(true); }
      }
    } else {
      setSelectedSound(sound.id);
      setIsAudioPlaying(true);
      if (audioRef.current) { audioRef.current.src = sound.url; audioRef.current.play(); }
    }
  };

  const toggleBreathing = () => {
      playFx('click');
      setIsActive(!isActive);
  }

  if (visualMode) {
    return (
      <div 
        className="fixed inset-0 z-50 bg-black flex items-center justify-center cursor-pointer"
        onClick={() => setVisualMode(false)}
      >
        <div className="absolute top-10 text-white/30 text-xs uppercase tracking-widest animate-pulse">Toca para salir</div>
        <div className="w-20 h-20 bg-cyan-500/50 rounded-full blur-xl animate-[ping_4s_cubic-bezier(0,0,0.2,1)_infinite]"></div>
        <div className="absolute w-40 h-40 border border-cyan-500/20 rounded-full animate-[spin_10s_linear_infinite]"></div>
      </div>
    );
  }

  return (
    <div className="flex flex-col items-stretch space-y-6 pb-20 animate-fade-in">
      
      {/* Header Card */}
      <div className="glass-panel p-8 rounded-[40px] text-center relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-cyan-400 to-blue-500"></div>
        <h2 className="text-3xl font-black text-white font-outfit mb-2">Santuario Zen</h2>
        <p className="text-white/40 text-xs uppercase tracking-widest">Conecta con el Silencio</p>
      </div>

      {/* Breathing UI - Responsive Container */}
      <div className="flex justify-center py-6">
        <div className={`w-64 h-64 rounded-full border border-white/10 flex items-center justify-center relative transition-all duration-[4000ms] shadow-2xl ${
          isActive 
            ? (stage === 'Inhala' ? 'scale-110 bg-cyan-400/10 shadow-[0_0_50px_rgba(34,211,238,0.2)]' : stage === 'Exhala' ? 'scale-90 bg-transparent' : 'scale-110 bg-cyan-400/20') 
            : 'scale-100 bg-white/5 hover:scale-105'
        }`}>
          {isActive && <div className="absolute inset-0 rounded-full border border-cyan-400/30 animate-ping" style={{ animationDuration: '4s' }} />}
          <div className="flex flex-col items-center z-10">
            <span className="text-6xl font-black text-cyan-400 mb-1 font-outfit">{isActive ? counter : '∞'}</span>
            <span className="text-white font-bold tracking-widest uppercase text-[10px]">{isActive ? stage : 'Respirar'}</span>
          </div>
        </div>
      </div>

      {/* Controls */}
      <div className="grid grid-cols-2 gap-4">
        <button
          onClick={toggleBreathing}
          className={`py-5 rounded-[24px] font-black tracking-widest uppercase text-xs transition-all border ${
            isActive 
              ? 'bg-red-500/10 text-red-400 border-red-500/20' 
              : 'bg-white/10 text-white border-white/10 hover:bg-white/20'
          }`}
        >
          {isActive ? 'Detener' : 'Iniciar Respiración'}
        </button>
        <button
          onClick={() => { playFx('activate'); setVisualMode(true); }}
          className="py-5 rounded-[24px] font-black tracking-widest uppercase text-xs transition-all bg-gradient-to-r from-cyan-600 to-blue-600 text-white shadow-lg hover:brightness-110"
        >
          Foco Visual
        </button>
      </div>

      {/* Ambience Grid */}
      <div className="space-y-4 pt-4">
        <h3 className="text-xs font-bold text-white/40 uppercase tracking-[0.2em] pl-2">Atmósferas Sonoras</h3>
        <div className="grid grid-cols-2 gap-3">
          {soundOptions.map((sound) => (
            <button
              key={sound.id}
              onClick={() => toggleSound(sound)}
              className={`p-4 rounded-3xl flex items-center gap-3 transition-all border relative overflow-hidden group ${
                selectedSound === sound.id 
                  ? `${sound.color} border-white/20 shadow-lg` 
                  : 'bg-white/5 text-white/30 border-transparent hover:bg-white/10'
              }`}
            >
              <div className={`w-10 h-10 rounded-2xl flex items-center justify-center bg-white/10 shrink-0`}>
                <i className={`fas ${sound.icon} text-lg ${selectedSound === sound.id && isAudioPlaying ? 'animate-pulse' : ''}`}></i>
              </div>
              <span className="text-xs font-bold truncate group-hover:text-white transition-colors">{sound.label}</span>
              {selectedSound === sound.id && isAudioPlaying && (
                <div className="absolute bottom-0 left-0 h-1 bg-current w-full animate-pulse opacity-50"></div>
              )}
            </button>
          ))}
        </div>
      </div>

      <audio ref={audioRef} loop onPlay={() => setIsAudioPlaying(true)} onPause={() => setIsAudioPlaying(false)} />
    </div>
  );
};

export default ZenZone;
