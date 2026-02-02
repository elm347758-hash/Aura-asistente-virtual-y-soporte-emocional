
import React, { useState, useEffect } from 'react';

export const HeaderWidget: React.FC = () => {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const getGreeting = () => {
    const hrs = time.getHours();
    if (hrs < 6) return 'Descansa...';
    if (hrs < 12) return 'Buenos días';
    if (hrs < 20) return 'Buenas tardes';
    return 'Buenas noches';
  };

  return (
    <div className="flex flex-col items-start">
      <div className="flex items-baseline gap-2">
        <h2 className="text-4xl font-outfit font-bold tracking-tighter text-transparent bg-clip-text bg-gradient-to-r from-white to-white/60">
          {time.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
        </h2>
        <span className="text-xs font-bold uppercase tracking-widest text-emerald-400 animate-pulse">● Live</span>
      </div>
      <p className="text-sm font-medium text-white/50 uppercase tracking-wider">
        {time.toLocaleDateString('es-ES', { weekday: 'short', day: 'numeric', month: 'short' })} • {getGreeting()}
      </p>
    </div>
  );
};
