
import React, { useEffect, useState, useRef } from 'react';
import { SOUND_LIBRARY } from '../utils/sounds';

interface AuraAvatarProps {
  isActive: boolean;
  isSpeaking: boolean;
  isThinking?: boolean;
  interactionTrigger?: number;
}

const AuraAvatar: React.FC<AuraAvatarProps> = ({ isActive, isSpeaking, isThinking, interactionTrigger }) => {
  const [waving, setWaving] = useState(false);
  const [isBlinking, setIsBlinking] = useState(false);
  const [isAcknowledging, setIsAcknowledging] = useState(false);
  
  // Refs
  const blinkTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const ackTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const thinkingAudioRef = useRef<HTMLAudioElement | null>(null);

  // --- 0. Thinking/Listening Sound Logic ---
  useEffect(() => {
    if (isThinking) {
      if (!thinkingAudioRef.current) {
        thinkingAudioRef.current = new Audio(SOUND_LIBRARY.thinking);
        thinkingAudioRef.current.loop = true; 
        thinkingAudioRef.current.volume = 0.05; // Ultra subtle volume for comfort
      }
      thinkingAudioRef.current.play().catch(e => console.debug("Audio play blocked", e));
    } else {
      if (thinkingAudioRef.current) {
        thinkingAudioRef.current.pause();
        thinkingAudioRef.current.currentTime = 0;
      }
    }
    return () => { 
        if (thinkingAudioRef.current) {
            thinkingAudioRef.current.pause();
            thinkingAudioRef.current = null;
        }
    };
  }, [isThinking]);

  // --- 1. Natural Blinking ---
  useEffect(() => {
    const triggerBlink = () => {
      setIsBlinking(true);
      setTimeout(() => setIsBlinking(false), 150);
      const nextBlinkDelay = Math.random() * 4000 + 2000;
      blinkTimeoutRef.current = setTimeout(triggerBlink, nextBlinkDelay);
    };
    triggerBlink();
    return () => { if (blinkTimeoutRef.current) clearTimeout(blinkTimeoutRef.current); };
  }, []);

  // --- 2. Wave Greeting ---
  useEffect(() => {
    if (isActive) {
      setWaving(true);
      const timer = setTimeout(() => setWaving(false), 3000);
      return () => clearTimeout(timer);
    } else {
      setWaving(false);
    }
  }, [isActive]);

  // --- 3. Interaction Ack ---
  useEffect(() => {
    if (!interactionTrigger) return;
    setIsAcknowledging(true);
    if (ackTimeoutRef.current) clearTimeout(ackTimeoutRef.current);
    ackTimeoutRef.current = setTimeout(() => setIsAcknowledging(false), 400);
    return () => { if (ackTimeoutRef.current) clearTimeout(ackTimeoutRef.current); };
  }, [interactionTrigger]);

  const eyeHeightClass = isBlinking 
    ? 'h-1 scale-y-10' 
    : isThinking 
        ? 'h-10 scale-y-90' // Eyes open but focused when listening/thinking
        : 'h-14 scale-y-100';

  return (
    <div className="relative w-80 h-80 flex items-center justify-center select-none pointer-events-none perspective-[1000px]">
      
      {/* Aura Field */}
      <div className={`absolute inset-0 rounded-full blur-[80px] transition-all duration-1000 opacity-50 ${
        isSpeaking 
            ? 'bg-fuchsia-500 scale-125' 
            : isThinking
                ? 'bg-cyan-500 scale-110 animate-pulse' // Pulsing Cyan for "Listening/Processing"
                : isActive 
                    ? 'bg-violet-600 scale-110' 
                    : 'bg-slate-800 scale-90'
      }`} />

      {/* Head */}
      <div 
        className={`relative w-48 h-56 bg-black rounded-[45%] flex flex-col items-center pt-16 transition-all duration-500 shadow-2xl border border-white/10 z-10 ${
          isActive ? 'opacity-100' : 'translate-y-4 opacity-80'
        } ${
          isAcknowledging ? 'scale-[1.02] brightness-125 -translate-y-2' : isActive ? 'translate-y-0' : 'translate-y-4'
        }`}
        style={{
          background: 'linear-gradient(135deg, #1a1a2e 0%, #000 100%)',
          boxShadow: isActive ? '0 0 60px rgba(139, 92, 246, 0.4), inset 0 0 20px rgba(255,255,255,0.1)' : 'none'
        }}
      >
        {/* Face Texture */}
        <div className="absolute inset-0 opacity-40 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] mix-blend-overlay rounded-[45%]" />

        {/* Eyes */}
        <div className="flex gap-8 z-20">
          <div className={`relative w-10 bg-white rounded-full transition-all duration-150 overflow-hidden flex items-center justify-center ${eyeHeightClass} ${isSpeaking ? 'animate-eye-glow' : 'shadow-[0_0_20px_#fff]'} ${isThinking ? 'shadow-[0_0_25px_#22d3ee]' : ''}`}>
            <div className={`w-4 h-6 rounded-full blur-[2px] transition-transform duration-150 ${
                isSpeaking 
                    ? 'scale-125 bg-violet-400' 
                    : isThinking 
                        ? 'scale-90 bg-cyan-400' // Cyan pupil when thinking
                        : 'scale-100 bg-violet-500'
            }`} />
          </div>
          <div className={`relative w-10 bg-white rounded-full transition-all duration-150 overflow-hidden flex items-center justify-center ${eyeHeightClass} ${isSpeaking ? 'animate-eye-glow' : 'shadow-[0_0_20px_#fff]'} ${isThinking ? 'shadow-[0_0_25px_#22d3ee]' : ''}`}>
            <div className={`w-4 h-6 rounded-full blur-[2px] transition-transform duration-150 ${
                isSpeaking 
                    ? 'scale-125 bg-violet-400' 
                    : isThinking 
                        ? 'scale-90 bg-cyan-400' 
                        : 'scale-100 bg-violet-500'
            }`} />
          </div>
        </div>

        {/* Dynamic Waveform Mouth */}
        <div className="mt-8 h-8 flex items-center justify-center gap-1.5 z-20">
          {isSpeaking ? (
            <>
              <div className="w-1.5 bg-white rounded-full animate-voice-wave-1 shadow-[0_0_10px_white]"></div>
              <div className="w-1.5 bg-white rounded-full animate-voice-wave-2 shadow-[0_0_10px_white]"></div>
              <div className="w-1.5 bg-white rounded-full animate-voice-wave-3 shadow-[0_0_10px_white]"></div>
              <div className="w-1.5 bg-white rounded-full animate-voice-wave-2 shadow-[0_0_10px_white]"></div>
              <div className="w-1.5 bg-white rounded-full animate-voice-wave-1 shadow-[0_0_10px_white]"></div>
            </>
          ) : isThinking ? (
             // Thinking Animation (Sine wave)
             <div className="flex gap-1">
                <div className="w-1.5 h-1.5 bg-cyan-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></div>
                <div className="w-1.5 h-1.5 bg-cyan-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></div>
                <div className="w-1.5 h-1.5 bg-cyan-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></div>
             </div>
          ) : isActive ? (
             // Resting smile/line
             <div className="w-8 h-1 bg-white/20 rounded-full shadow-inner"></div>
          ) : (
             // Inactive
             <div className="w-4 h-1 bg-white/5 rounded-full"></div>
          )}
        </div>
      </div>

      {/* Hand */}
      <div className={`absolute right-6 bottom-16 w-14 h-18 bg-gradient-to-t from-violet-600 to-fuchsia-400 rounded-xl z-20 origin-bottom-right transition-all duration-700 blur-[0.5px] border border-white/20 shadow-lg ${
        waving 
          ? 'animate-wave opacity-100 rotate-0 translate-y-0 translate-x-0' 
          : 'translate-y-12 translate-x-4 opacity-0 rotate-45 pointer-events-none'
      }`}>
         <div className="absolute inset-0 bg-white/20 animate-pulse rounded-xl" />
         <div className="absolute -left-2 top-4 w-4 h-6 bg-violet-500 rounded-full -rotate-45 -z-10" />
      </div>

      {/* Orbitals */}
      <div className="absolute w-72 h-72 border border-white/10 rounded-full animate-spin-slow opacity-30 pointer-events-none" style={{ animationDuration: '20s' }} />
      <div className="absolute w-80 h-80 border border-dashed border-white/5 rounded-full animate-spin-reverse-slow opacity-20 pointer-events-none" style={{ animationDuration: '30s' }} />

      <style>{`
        @keyframes wave {
          0% { transform: rotate(0deg); }
          20% { transform: rotate(-15deg); }
          40% { transform: rotate(10deg); }
          60% { transform: rotate(-15deg); }
          80% { transform: rotate(5deg); }
          100% { transform: rotate(0deg); }
        }
        @keyframes eye-glow {
          0%, 100% { box-shadow: 0 0 20px #fff; }
          50% { box-shadow: 0 0 45px #e879f9; }
        }
        @keyframes voice-wave-1 { 0%, 100% { height: 4px; opacity: 0.5; } 50% { height: 12px; opacity: 1; } }
        @keyframes voice-wave-2 { 0%, 100% { height: 8px; opacity: 0.5; } 50% { height: 20px; opacity: 1; } }
        @keyframes voice-wave-3 { 0%, 100% { height: 6px; opacity: 0.5; } 50% { height: 24px; opacity: 1; } }
        
        .animate-wave { animation: wave 2.5s ease-in-out infinite; }
        .animate-eye-glow { animation: eye-glow 1.5s ease-in-out infinite; }
        .animate-voice-wave-1 { animation: voice-wave-1 0.6s ease-in-out infinite; }
        .animate-voice-wave-2 { animation: voice-wave-2 0.5s ease-in-out infinite; }
        .animate-voice-wave-3 { animation: voice-wave-3 0.4s ease-in-out infinite; }
      `}</style>
    </div>
  );
};

export default AuraAvatar;
