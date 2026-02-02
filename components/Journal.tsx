
import React, { useState } from 'react';
import { JournalEntry } from '../types';
import { playFx } from '../utils/sounds';

interface JournalProps {
  entries: JournalEntry[];
  onAddEntry: (entry: Omit<JournalEntry, 'id' | 'timestamp'>) => void;
}

const Journal: React.FC<JournalProps> = ({ entries, onAddEntry }) => {
  const [content, setContent] = useState('');
  const [category, setCategory] = useState<JournalEntry['category']>('reflexion');

  const categories: {id: JournalEntry['category'], label: string, icon: string, color: string}[] = [
    { id: 'reflexion', label: 'Inspiración', icon: 'fa-brain', color: 'from-violet-500 to-indigo-600' },
    { id: 'gratitud', label: 'Gratitud', icon: 'fa-heart-pulse', color: 'from-rose-500 to-pink-600' },
    { id: 'sueño', label: 'Visiones', icon: 'fa-moon', color: 'from-cyan-500 to-blue-600' },
  ];

  const prompts = [
    "¿Qué pequeño detalle me hizo sonreír hoy?",
    "¿Qué dejaría ir si no tuviera miedo?",
    "¿Cómo me sentí al despertar esta mañana?",
    "Una palabra que describe mi energía hoy es...",
    "¿Qué agradezco de mi cuerpo hoy?"
  ];

  const generatePrompt = () => {
    playFx('click');
    const random = prompts[Math.floor(Math.random() * prompts.length)];
    setContent(random + " \n\nR: ");
  };

  const handleSave = () => {
      if(content.trim()) { 
          playFx('write'); // Sound effect
          onAddEntry({ content, title: 'Nueva entrada', category }); 
          setContent(''); 
      } 
  }

  const handleCategory = (id: JournalEntry['category']) => {
      setCategory(id);
      playFx('click');
  }

  return (
    <div className="space-y-8 animate-fade-in pb-20">
      <div className="glass-morphism p-8 rounded-[40px] border-white/10 shadow-2xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-32 h-32 bg-fuchsia-600/20 blur-[60px] rounded-full pointer-events-none" />
        
        <div className="flex justify-between items-end mb-8">
           <h2 className="text-3xl font-black italic leading-none">Bitácora<br/>Estelar</h2>
           <button onClick={generatePrompt} className="bg-white/10 hover:bg-white/20 px-4 py-2 rounded-full text-[10px] font-bold uppercase tracking-wider text-fuchsia-300 transition-colors">
             <i className="fas fa-magic mr-2"></i> Inspiración
           </button>
        </div>
        
        <div className="flex gap-2 mb-6 overflow-x-auto pb-2 scrollbar-hide">
          {categories.map(cat => (
            <button
              key={cat.id}
              onClick={() => handleCategory(cat.id)}
              className={`flex-1 py-4 px-2 rounded-[20px] transition-all duration-300 border flex flex-col items-center gap-1 min-w-[80px] ${
                category === cat.id 
                ? `bg-white text-black border-white shadow-lg scale-100` 
                : 'bg-white/5 text-white/40 border-transparent hover:bg-white/10 scale-95'
              }`}
            >
              <i className={`fas ${cat.icon} text-lg mb-1`}></i>
              <span className="text-[8px] font-black uppercase tracking-widest">{cat.label}</span>
            </button>
          ))}
        </div>

        <textarea
          value={content}
          onChange={(e) => setContent(e.target.value)}
          placeholder={`Hoy mi ${category === 'gratitud' ? 'corazón agradece' : category === 'sueño' ? 'alma soñó con' : 'mente piensa en'}...`}
          className="w-full bg-black/20 border border-white/10 rounded-[24px] p-6 text-sm text-white mb-6 h-48 focus:outline-none focus:ring-1 focus:ring-fuchsia-500/50 transition-all placeholder:text-white/10 resize-none italic leading-relaxed"
        />

        <button
          onClick={handleSave}
          className="w-full py-5 bg-gradient-to-r from-fuchsia-600 to-violet-600 text-white font-black rounded-[24px] transition-all shadow-lg hover:scale-[0.98] active:scale-95 uppercase tracking-widest text-xs"
        >
          Guardar Memoria
        </button>
      </div>

      <div className="space-y-4">
        <h3 className="text-[10px] font-black uppercase tracking-[0.4em] text-white/40 ml-4">Historial</h3>
        {entries.slice().reverse().map(entry => (
          <div key={entry.id} className="glass-panel p-6 rounded-[30px] border-l-[8px] border-fuchsia-500 relative group">
            <div className="flex justify-between items-center mb-3">
              <span className="text-[9px] font-black tracking-[0.2em] uppercase text-fuchsia-400 bg-fuchsia-400/10 px-2 py-1 rounded-md">{entry.category}</span>
              <span className="text-[9px] font-bold opacity-30">{new Date(entry.timestamp).toLocaleDateString()}</span>
            </div>
            <p className="text-sm text-white/80 leading-relaxed font-medium italic">"{entry.content}"</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Journal;
