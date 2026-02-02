
import React, { useState, useMemo } from 'react';
import { ChatSession } from '../types';

interface HistoryViewProps {
  sessions: ChatSession[];
  onLoadSession: (session: ChatSession) => void;
  onDeleteSession: (id: string) => void;
  onBack: () => void;
}

const HistoryView: React.FC<HistoryViewProps> = ({ sessions, onLoadSession, onDeleteSession, onBack }) => {
  const [searchQuery, setSearchQuery] = useState('');

  const filteredSessions = useMemo(() => {
    // Create a copy and reverse to show newest first
    const reversedSessions = [...sessions].reverse();
    
    if (!searchQuery.trim()) return reversedSessions;

    const query = searchQuery.toLowerCase();
    return reversedSessions.filter(session => 
      session.preview.toLowerCase().includes(query) ||
      session.messages.some(msg => msg.text.toLowerCase().includes(query))
    );
  }, [sessions, searchQuery]);

  return (
    <div className="h-full flex flex-col animate-enter">
      <div className="flex items-center gap-4 mb-6">
        <button onClick={onBack} className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center active:scale-90 transition-transform">
          <i className="fas fa-arrow-left"></i>
        </button>
        <h2 className="text-2xl font-bold font-outfit">Memorias de Aura</h2>
      </div>

      {/* Search Bar */}
      <div className="mb-6 relative group">
        <div className="absolute left-4 top-1/2 -translate-y-1/2 text-white/40 group-focus-within:text-violet-400 transition-colors">
          <i className="fas fa-search"></i>
        </div>
        <input 
          type="text" 
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Buscar recuerdos..." 
          className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 pl-12 pr-4 text-sm text-white placeholder:text-white/30 focus:outline-none focus:bg-white/10 focus:border-violet-500/50 transition-all shadow-sm"
        />
        {searchQuery && (
          <button 
            onClick={() => setSearchQuery('')}
            className="absolute right-4 top-1/2 -translate-y-1/2 text-white/30 hover:text-white transition-colors"
          >
            <i className="fas fa-times-circle"></i>
          </button>
        )}
      </div>

      <div className="flex-1 overflow-y-auto space-y-4 pb-24 scrollbar-hide">
        {filteredSessions.length === 0 ? (
          <div className="text-center opacity-40 mt-20">
            <i className={`fas ${searchQuery ? 'fa-search' : 'fa-box-open'} text-4xl mb-4`}></i>
            <p>{searchQuery ? 'No se encontraron coincidencias.' : 'No hay memorias guardadas aún.'}</p>
          </div>
        ) : (
          filteredSessions.map(session => (
            <div key={session.id} className="glass-panel p-6 rounded-3xl relative group hover:bg-white/10 transition-colors">
              <div className="flex justify-between items-start mb-2">
                <span className="text-xs font-bold text-violet-400 uppercase tracking-widest">
                  {new Date(session.timestamp).toLocaleDateString()} • {new Date(session.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </span>
                <button 
                  onClick={(e) => { e.stopPropagation(); onDeleteSession(session.id); }}
                  className="w-8 h-8 rounded-full bg-red-500/10 text-red-400 flex items-center justify-center hover:bg-red-500 hover:text-white transition-colors"
                >
                  <i className="fas fa-trash text-xs"></i>
                </button>
              </div>
              <p className="text-sm text-white/80 line-clamp-2 mb-4 italic">"{session.preview}..."</p>
              <button 
                onClick={() => onLoadSession(session)}
                className="w-full py-3 rounded-xl bg-white/5 border border-white/10 text-xs font-bold uppercase tracking-widest hover:bg-white/10 transition-all"
              >
                Revivir Conversación
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default HistoryView;
