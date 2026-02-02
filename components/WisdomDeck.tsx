
import React, { useState } from 'react';
import { playFx } from '../utils/sounds';

const CARDS = [
  { id: 1, title: "El Guerrero de Luz", text: "Tu fuerza no reside en tu espada, sino en tu capacidad de iluminar la oscuridad de otros.", icon: "fa-sun" },
  { id: 2, title: "La Marea", text: "Todo va y viene. No luches contra la corriente; aprende a flotar y llegarás a la orilla.", icon: "fa-water" },
  { id: 3, title: "El Silencio", text: "Las respuestas que buscas a gritos, a menudo se encuentran susurrando en tu silencio.", icon: "fa-volume-mute" },
  { id: 4, title: "El Espejo", text: "Lo que ves en los demás es un reflejo de lo que llevas dentro. Pule tu interior.", icon: "fa-mirror" },
  { id: 5, title: "La Semilla", text: "Un pequeño paso hoy es el bosque gigante de mañana. Ten paciencia con tu proceso.", icon: "fa-seedling" },
  { id: 6, title: "El Fénix", text: "A veces es necesario quemarse por completo para renacer con alas doradas.", icon: "fa-fire" },
];

export const WisdomDeck: React.FC = () => {
  const [card, setCard] = useState<typeof CARDS[0] | null>(null);
  const [isFlipping, setIsFlipping] = useState(false);

  const drawCard = () => {
    setIsFlipping(true);
    playFx('hover'); // Swoosh effect
    setTimeout(() => {
      const random = CARDS[Math.floor(Math.random() * CARDS.length)];
      setCard(random);
      setIsFlipping(false);
      playFx('magic'); // Magical Reveal
    }, 1000);
  };

  return (
    <div className="h-full flex flex-col items-center justify-center p-6 text-center animate-enter space-y-8">
      <header>
        <h2 className="text-3xl font-black font-outfit text-transparent bg-clip-text bg-gradient-to-r from-amber-200 to-yellow-500">Oráculo Interior</h2>
        <p className="text-white/40 text-xs uppercase tracking-widest mt-2">Descubre tu mensaje de hoy</p>
      </header>

      <div className="relative w-64 h-96 perspective-[1000px]">
        {!card && !isFlipping ? (
           <button 
             onClick={drawCard}
             className="w-full h-full rounded-[30px] bg-gradient-to-br from-violet-900 to-indigo-900 border-2 border-white/10 flex flex-col items-center justify-center shadow-2xl hover:scale-105 transition-transform group"
           >
             <i className="fas fa-sparkles text-4xl text-white/20 group-hover:text-white/60 mb-4 transition-colors"></i>
             <span className="text-xs font-bold uppercase tracking-widest text-white/40">Tocar para Revelar</span>
           </button>
        ) : (
          <div className={`w-full h-full relative transition-all duration-1000 transform-style-3d ${isFlipping ? 'rotate-y-180' : ''}`}>
             {isFlipping ? (
               <div className="absolute inset-0 bg-white/10 rounded-[30px] border border-white/20 backdrop-blur-xl flex items-center justify-center">
                 <div className="animate-spin text-4xl text-white"><i className="fas fa-circle-notch"></i></div>
               </div>
             ) : (
               <div className="absolute inset-0 bg-gradient-to-br from-amber-500/10 to-violet-500/10 glass-panel rounded-[30px] border border-amber-500/30 p-8 flex flex-col items-center justify-between shadow-[0_0_50px_rgba(251,191,36,0.1)]">
                 <div className="w-16 h-16 rounded-full bg-amber-500/20 flex items-center justify-center text-2xl text-amber-300 mb-4">
                   <i className={`fas ${card?.icon}`}></i>
                 </div>
                 <div>
                   <h3 className="text-2xl font-bold font-outfit text-amber-100 mb-4">{card?.title}</h3>
                   <p className="text-sm text-white/80 leading-relaxed italic">"{card?.text}"</p>
                 </div>
                 <button onClick={() => { playFx('click'); setCard(null); }} className="text-xs font-bold uppercase tracking-widest text-white/40 hover:text-white mt-4">
                   <i className="fas fa-redo mr-2"></i> Nueva Carta
                 </button>
               </div>
             )}
          </div>
        )}
      </div>
    </div>
  );
};
