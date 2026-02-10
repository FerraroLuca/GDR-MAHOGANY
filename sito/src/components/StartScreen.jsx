import React, { useState } from 'react';
import { ThemeIcon } from './Icons';
import { LoaderCircle } from 'lucide-react';

const PRESETS = [
  { id: "fantasy", title: "Il Regno Perduto", description: "Un classico fantasy medievale. Draghi, magia antica e regni in rovina.", icon: "sword", promptContext: "Fantasy Medievale Classico. Il giocatore è un avventuriero in cerca di gloria in un regno decaduto infestato da mostri." },
  { id: "scifi", title: "Deriva Spaziale", description: "Horror fantascientifico su una nave spaziale abbandonata.", icon: "rocket", promptContext: "Sci-Fi Horror. Il giocatore si sveglia dal criosonno su una nave spaziale alla deriva. Qualcosa si aggira nei corridoi." },
  { id: "cyberpunk", title: "Neo-City 2099", description: "Hacker, corporazioni spietate e luci al neon in una città sommersa.", icon: "skull", promptContext: "Cyberpunk Dystopian. Il giocatore è un mercenario (Edgerunner) che cerca di sopravvivere nei bassifondi tecnologici." },
  { id: "mystery", title: "L'Oscura Villa", description: "Investigazione lovecraftiana negli anni '20.", icon: "wand", promptContext: "Lovecraftian Horror/Mystery. Anni 1920. Il giocatore è un investigatore privato chiamato in una villa isolata dove accadono cose strane." }
];

export const StartScreen = ({ onStartGame, isLoading }) => {
  const [customInput, setCustomInput] = useState("");

  return (
    <div className="flex flex-col items-center justify-center min-h-screen p-4 sm:p-8 w-full max-w-5xl mx-auto">
      <div className="text-center mb-12">
        <h1 className="text-5xl md:text-7xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-amber-200 to-yellow-500 mb-4 tracking-tighter drop-shadow-lg filter">Chronicles of Mahogany</h1>
        <p className="text-slate-400 text-lg md:text-xl max-w-2xl mx-auto">Scegli il tuo destino. L'IA plasmerà il mondo attorno alle tue scelte.</p>
      </div>

      {isLoading ? (
        <div className="flex flex-col items-center animate-pulse">
          <div className="w-16 h-16 border-4 border-amber-500 border-t-transparent rounded-full animate-spin mb-4"></div>
          <p className="text-amber-500 text-xl font-serif">Il Dungeon Master sta preparando il mondo...</p>
        </div>
      ) : (
        <div className="w-full">
          <h2 className="text-2xl font-serif text-slate-200 mb-6 border-b border-slate-700 pb-2">Temi Consigliati</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
            {PRESETS.map(p => (
              <button key={p.id} onClick={() => onStartGame(p.promptContext)} className="group relative flex flex-col p-6 bg-slate-800/50 hover:bg-slate-800 border border-slate-700 hover:border-amber-500/50 rounded-xl transition-all duration-300 text-left overflow-hidden shadow-lg hover:shadow-amber-500/10">
                <div className="absolute top-0 right-0 p-4 opacity-20 group-hover:opacity-40 transition-opacity transform group-hover:scale-110 duration-500 text-amber-500">
                  <ThemeIcon icon={p.icon} className="w-24 h-24" />
                </div>
                <div className="relative z-10">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="p-2 bg-slate-900 rounded-lg text-amber-500 group-hover:text-amber-400">
                      <ThemeIcon icon={p.icon} />
                    </div>
                    <h3 className="text-xl font-bold text-slate-100 group-hover:text-amber-400 transition-colors">{p.title}</h3>
                  </div>
                  <p className="text-slate-400 text-sm leading-relaxed">{p.description}</p>
                </div>
              </button>
            ))}
          </div>
          
          <div className="bg-slate-900/50 p-6 rounded-xl border border-slate-800">
            <h2 className="text-xl font-serif text-slate-200 mb-4 flex items-center gap-2"><span className="text-amber-500">✎</span> Crea la tua Storia</h2>
            <div className="flex flex-col sm:flex-row gap-4">
              <input 
                type="text" 
                value={customInput} 
                onChange={(e) => setCustomInput(e.target.value)} 
                placeholder="Es: Un investigatore a Londra nel 1888 che da la caccia ai vampiri..." 
                className="flex-1 bg-slate-950 border border-slate-700 text-slate-200 px-4 py-3 rounded-lg focus:outline-none focus:border-amber-500 focus:ring-1 focus:ring-amber-500 transition-all placeholder-slate-600"
              />
              <button 
                onClick={() => customInput.trim() && onStartGame(customInput)} 
                disabled={!customInput.trim()} 
                className="bg-amber-600 hover:bg-amber-500 disabled:bg-slate-700 disabled:cursor-not-allowed text-white font-bold py-3 px-8 rounded-lg transition-all duration-200 shadow-lg hover:shadow-amber-500/20 active:scale-95"
              >
                Inizia
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};