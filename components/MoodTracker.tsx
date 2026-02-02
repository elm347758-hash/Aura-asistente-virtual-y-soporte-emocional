
import React, { useState } from 'react';
import { MoodEntry } from '../types';
import { playFx } from '../utils/sounds';

interface MoodTrackerProps {
  entries: MoodEntry[];
  onAddEntry: (mood: number, note: string) => void;
}

const MoodTracker: React.FC<MoodTrackerProps> = ({ entries, onAddEntry }) => {
  const [selectedMood, setSelectedMood] = useState<number>(3);
  const [note, setNote] = useState('');

  const moods = [
    { value: 1, icon: 'fa-ghost', label: 'Eclíptico', color: 'bg-indigo-500 shadow-indigo-500/40' },
    { value: 2, icon: 'fa-cloud-meatball', label: 'Denso', color: 'bg-blue-500 shadow-blue-500/40' },
    { value: 3, icon: 'fa-sun', label: 'Radiante', color: 'bg-amber-400 shadow-amber-400/40' },
    { value: 4, icon: 'fa-bolt-lightning', label: 'Eléctrico', color: 'bg-emerald-400 shadow-emerald-400/40' },
    { value: 5, icon: 'fa-fire-flame-curved', label: 'Cósmico', color: 'bg-rose-500 shadow-rose-500/40' },
  ];

  const handleMoodSelect = (val: number) => {
      setSelectedMood(val);
      playFx('click');
  }

  const handleSave = () => {
    if(note.trim()){ 
        playFx('success');
        onAddEntry(selectedMood, note); 
        setNote(''); 
    }
  }

  return (
    <div className="space-y-10 animate-fade-in">
      <div className="glass-morphism p-10 rounded-[45px] border-white/10 relative overflow-hidden">
        {/* Background glow for the card */}
        <div className="absolute -top-10 -right-10 w-40 h-40 bg-rose-500/10 blur-3xl rounded-full" />
        
        <h2 className="text-3xl font-black mb-10 italic leading-tight">¿Qué color tiene tu alma ahora?</h2>
        
        <div className="flex justify-between items-center mb-12">
          {moods.map((m) => (
            <button
              key={m.value}
              onClick={() => handleMoodSelect(m.value)}
              className={`flex flex-col items-center gap-3 p-5 rounded-[30px] transition-all duration-500 ${
                selectedMood === m.value 
                ? `${m.color} text-white scale-110 shadow-2xl` 
                : 'opacity-30 hover:opacity-60 scale-90'
              }`}
            >
              <i className={`fas ${m.icon} text-2xl`}></i>
              <span className="text-[9px] font-black uppercase tracking-widest">{m.label}</span>
            </button>
          ))}
        </div>

        <div className="relative group mb-8">
          <textarea
            value={note}
            onChange={(e) => setNote(e.target.value)}
            placeholder="Captura este instante en palabras..."
            className="w-full bg-white/5 border border-white/10 rounded-[30px] p-8 text-sm text-white h-40 focus:outline-none focus:ring-2 focus:ring-amber-500/50 transition-all placeholder:text-white/20 resize-none leading-relaxed"
          />
          <div className="absolute bottom-6 right-6 opacity-20 group-focus-within:opacity-100 transition-opacity">
            <i className="fas fa-feather-pointed"></i>
          </div>
        </div>

        <button
          onClick={handleSave}
          className="w-full py-6 bg-white text-black font-extrabold rounded-[30px] transition-all shadow-[0_15px_30px_rgba(255,255,255,0.2)] hover:scale-95 active:scale-90 uppercase tracking-widest text-xs"
        >
          Anclar Sentimiento
        </button>
      </div>

      <div className="space-y-6">
        <h3 className="text-[10px] font-black uppercase tracking-[0.4em] text-white/40 ml-6">Tu Galaxia de Emociones</h3>
        <div className="grid gap-4 pb-10">
          {entries.slice().reverse().map((entry) => (
            <div key={entry.id} className="glass-morphism p-6 rounded-[35px] flex items-center justify-between border-white/5 group hover:border-white/20 transition-all">
              <div className="flex items-center gap-6">
                <div className={`w-14 h-14 rounded-2xl flex items-center justify-center bg-white/5 group-hover:bg-white/10 transition-colors`}>
                   <i className={`fas ${moods.find(m => m.value === entry.mood)?.icon} text-xl text-amber-400`}></i>
                </div>
                <div>
                  <p className="text-sm font-bold text-white/90 leading-tight mb-1">{entry.note}</p>
                  <p className="text-[9px] font-bold opacity-30 uppercase tracking-[0.2em]">
                    {new Date(entry.timestamp).toLocaleDateString('es-ES', { day: '2-digit', month: 'long' })} • {new Date(entry.timestamp).toLocaleTimeString('es-ES', { hour: '2-digit', minute: '2-digit' })}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default MoodTracker;
