
import React from 'react';
import { DailyMission } from '../types';
import { playFx } from '../utils/sounds';

interface DailyMissionsProps {
  missions: DailyMission[];
  onToggle: (id: string) => void;
}

const DailyMissions: React.FC<DailyMissionsProps> = ({ missions, onToggle }) => {
  const completedCount = missions.filter(m => m.completed).length;
  const progress = (completedCount / missions.length) * 100;
  
  // Lógica de Racha Simulada
  // Si hoy se completan todas, la racha aumenta.
  const isDayComplete = completedCount === missions.length;
  const currentStreak = isDayComplete ? 12 : 11;

  const handleToggle = (id: string, isCurrentlyCompleted: boolean) => {
    if (!isCurrentlyCompleted) {
        playFx('success', 0.5);
    } else {
        playFx('click');
    }
    onToggle(id);
  }

  return (
    <div className="space-y-8 animate-fade-in pb-20">
      <header className="space-y-6">
        <div className="flex justify-between items-end">
           <h2 className="text-3xl font-black italic">Energía Aura</h2>
           
           {/* STREAK VISUAL INDICATOR */}
           <div className="flex flex-col items-center bg-amber-500/10 px-5 py-3 rounded-2xl border border-amber-500/20 relative overflow-hidden group">
              {/* Background glow */}
              <div className="absolute inset-0 bg-amber-500/5 blur-xl group-hover:bg-amber-500/10 transition-colors"></div>
              
              <div className="flex items-center gap-3 relative z-10">
                  <div className="flex flex-col items-center">
                    <span className="text-3xl font-black text-amber-400 drop-shadow-[0_0_15px_rgba(245,158,11,0.5)]">
                        🔥 {currentStreak}
                    </span>
                  </div>
                  
                  <div className="w-[1px] h-8 bg-amber-500/20 mx-1"></div>

                  <div className="flex flex-col items-start justify-center">
                     <span className="text-[9px] font-bold uppercase tracking-widest text-amber-200/80 mb-1.5">Racha Actual</span>
                     {/* The Visual Dots (Last 4 days + Today) */}
                     <div className="flex gap-1.5">
                        {[1, 2, 3, 4].map(d => (
                            <div key={d} className="w-1.5 h-1.5 rounded-full bg-amber-600 shadow-[0_0_5px_rgba(217,119,6,0.5)] opacity-80"></div>
                        ))}
                        {/* Today's Indicator */}
                        <div className={`w-2 h-2 rounded-full transition-all duration-500 ${
                            isDayComplete 
                            ? 'bg-amber-300 shadow-[0_0_10px_#fcd34d] scale-110' 
                            : 'bg-transparent border border-amber-400/60 animate-pulse'
                        }`}></div>
                     </div>
                  </div>
              </div>
           </div>
        </div>

        <div className="space-y-2">
            <div className="flex justify-between text-xs font-bold uppercase tracking-wider text-white/40">
                <span>Progreso Diario</span>
                <span>{Math.round(progress)}%</span>
            </div>
            <div className="h-3 bg-white/5 rounded-full overflow-hidden border border-white/5">
            <div 
                className="h-full bg-gradient-to-r from-violet-500 via-fuchsia-500 to-amber-500 transition-all duration-1000 ease-out"
                style={{ width: `${progress}%` }}
            />
            </div>
        </div>
      </header>

      <div className="grid gap-4">
        {missions.map((mission) => (
          <button
            key={mission.id}
            onClick={() => handleToggle(mission.id, mission.completed)}
            className={`p-6 rounded-[32px] text-left transition-all duration-300 border group ${
              mission.completed 
                ? 'bg-emerald-500/10 border-emerald-500/20 grayscale-0 scale-[0.98]' 
                : 'bg-white/5 border-white/10 hover:bg-white/10 hover:scale-[1.02]'
            }`}
          >
            <div className="flex items-center gap-5">
              <div className={`w-12 h-12 rounded-2xl flex items-center justify-center text-lg transition-colors shrink-0 ${
                mission.completed ? 'bg-emerald-500 text-white shadow-lg shadow-emerald-500/30' : 'bg-white/10 text-white/40'
              }`}>
                <i className={`fas ${mission.icon}`}></i>
              </div>
              <div className="flex-1 min-w-0">
                <h3 className={`font-bold text-base truncate ${mission.completed ? 'text-emerald-400 line-through opacity-50' : 'text-white'}`}>
                  {mission.title}
                </h3>
                <p className="text-xs text-white/40 truncate">{mission.description}</p>
              </div>
              <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all shrink-0 ${
                mission.completed ? 'bg-emerald-500 border-emerald-500' : 'border-white/20 group-hover:border-white/40'
              }`}>
                {mission.completed && <i className="fas fa-check text-[10px] text-white"></i>}
              </div>
            </div>
          </button>
        ))}
      </div>

      <div className="glass-panel p-6 rounded-[32px] text-center space-y-3 mt-4">
        <div className="w-12 h-12 bg-violet-600/20 text-violet-400 rounded-full flex items-center justify-center mx-auto text-xl">
          <i className="fas fa-trophy"></i>
        </div>
        <p className="text-xs text-white/50 leading-relaxed max-w-[200px] mx-auto">
          "La constancia es el puente entre tus sueños y tu realidad."
        </p>
      </div>
    </div>
  );
};

export default DailyMissions;
