
import React, { useState, useEffect } from 'react';
import { ChatWidgetData } from '../types';

interface ChatWidgetRendererProps {
  widget: ChatWidgetData;
  onInteract: (result: any) => void;
}

export const ChatWidgetRenderer: React.FC<ChatWidgetRendererProps> = ({ widget, onInteract }) => {
  if (widget.interacted) {
    return (
      <div className="mt-2 p-3 bg-white/5 rounded-xl border border-white/5 text-center">
        <span className="text-xs text-emerald-400 uppercase tracking-widest font-bold">
          <i className="fas fa-check-circle mr-2"></i> Completado
        </span>
      </div>
    );
  }

  switch (widget.type) {
    case 'mood-check':
      return <MoodCheckWidget onSelect={onInteract} />;
    case 'breath-guide':
      return <BreathGuideWidget onFinish={onInteract} />;
    default:
      return null;
  }
};

const MoodCheckWidget: React.FC<{ onSelect: (val: number) => void }> = ({ onSelect }) => {
  const moods = [
    { v: 1, i: 'fa-ghost', c: 'text-indigo-400' },
    { v: 3, i: 'fa-sun', c: 'text-amber-400' },
    { v: 5, i: 'fa-fire', c: 'text-rose-400' },
  ];

  return (
    <div className="mt-3 p-4 glass-panel rounded-2xl animate-enter">
      <p className="text-xs text-white/60 mb-3 text-center uppercase tracking-widest">Check-in Rápido</p>
      <div className="flex justify-center gap-4">
        {moods.map(m => (
          <button
            key={m.v}
            onClick={() => onSelect(m.v)}
            className="w-10 h-10 rounded-full bg-white/5 hover:bg-white/20 flex items-center justify-center transition-all active:scale-90"
          >
            <i className={`fas ${m.i} ${m.c}`}></i>
          </button>
        ))}
      </div>
    </div>
  );
};

const BreathGuideWidget: React.FC<{ onFinish: (val: boolean) => void }> = ({ onFinish }) => {
  const [active, setActive] = useState(false);
  const [text, setText] = useState('Iniciar');

  useEffect(() => {
    if (!active) return;
    let step = 0;
    const steps = ['Inhala', 'Mantén', 'Exhala'];
    
    setText(steps[0]);
    
    const interval = setInterval(() => {
      step++;
      if (step >= 3) {
        clearInterval(interval);
        setActive(false);
        setText('Terminado');
        setTimeout(() => onFinish(true), 1000);
      } else {
        setText(steps[step]);
      }
    }, 3000); // 3 seconds per step for a mini session

    return () => clearInterval(interval);
  }, [active, onFinish]);

  return (
    <div className="mt-3 p-4 glass-panel rounded-2xl flex items-center justify-between animate-enter border-l-4 border-cyan-400">
      <div>
        <h4 className="font-bold text-sm text-cyan-300">Pausa Zen</h4>
        <p className="text-[10px] text-white/50">9 segundos de calma</p>
      </div>
      
      <button
        onClick={() => !active && setActive(true)}
        disabled={active || text === 'Terminado'}
        className={`px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-wider transition-all min-w-[80px] ${
          active 
            ? 'bg-cyan-500/20 text-cyan-300 animate-pulse' 
            : text === 'Terminado' ? 'bg-emerald-500/20 text-emerald-400' : 'bg-white/10 hover:bg-white/20'
        }`}
      >
        {text}
      </button>
    </div>
  );
};
