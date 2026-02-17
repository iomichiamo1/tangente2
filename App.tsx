
import React, { useState } from 'react';
import { SlideType, SlideData } from './types';
import FormulaDisplay from './components/FormulaDisplay';
import InteractiveUnitCircle from './components/InteractiveUnitCircle';
import TangentRunner from './components/TangentRunner';

const App: React.FC = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [showShareModal, setShowShareModal] = useState(false);

  const handleNext = () => setCurrentSlide((prev) => Math.min(prev + 1, slides.length - 1));
  const handlePrev = () => setCurrentSlide((prev) => Math.max(prev - 1, 0));

  const slides: SlideData[] = [
    {
      id: 0,
      type: SlideType.INTRO,
      title: "Home",
      content: (
        <div className="text-center space-y-6 py-4 md:py-10">
          <div className="relative inline-block">
             <h1 className="text-5xl md:text-8xl font-black text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-600 mb-2 tracking-tighter">
              TANGENTE
            </h1>
            <div className="absolute -right-2 -top-2 w-8 h-8 bg-pink-500 rounded-full blur-xl opacity-40 animate-pulse"></div>
          </div>
          <p className="text-lg md:text-2xl text-slate-300 max-w-xl mx-auto font-light leading-relaxed px-4">
            Guida interattiva alle <span className="text-cyan-400 font-semibold italic">formule di addizione e sottrazione</span>.
          </p>
          <div className="flex flex-wrap justify-center gap-3 pt-6">
            <div className="px-4 py-2 bg-slate-800/80 rounded-full border border-slate-700 text-xs text-slate-400">Teoria</div>
            <div className="px-4 py-2 bg-slate-800/80 rounded-full border border-slate-700 text-xs text-slate-400">Pratica</div>
            <div className="px-4 py-2 bg-slate-800/80 rounded-full border border-slate-700 text-xs text-slate-400">Gaming</div>
          </div>
        </div>
      )
    },
    {
      id: 1,
      type: SlideType.FORMULA,
      title: "Le Formule",
      content: (
        <div className="space-y-6 md:space-y-10">
          <p className="text-lg text-slate-300 text-center font-light px-2">
            Struttura delle formule <span className="text-cyan-400 font-bold">frazionarie</span>:
          </p>
          
          <div className="grid grid-cols-1 gap-6 max-w-4xl mx-auto">
            <div className="animate-in slide-in-from-left duration-500">
              <h3 className="text-xl font-bold text-cyan-400 mb-2 ml-2">Addizione</h3>
              <FormulaDisplay 
                lhs="tan(α + β)" 
                numerator="tan α + tan β"
                denominator="1 - tan α · tan β"
                highlightColor="text-cyan-400"
                borderColor="border-cyan-500/20"
              />
            </div>

            <div className="animate-in slide-in-from-right duration-500 delay-75">
              <h3 className="text-xl font-bold text-pink-400 mb-2 ml-2">Sottrazione</h3>
              <FormulaDisplay 
                lhs="tan(α - β)" 
                numerator="tan α - tan β"
                denominator="1 + tan α · tan β"
                highlightColor="text-pink-400"
                borderColor="border-pink-500/20"
              />
            </div>
          </div>
        </div>
      )
    },
    {
      id: 2,
      type: SlideType.EXAMPLE,
      title: "Sviluppo Calcolo",
      content: (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-start">
          <div className="space-y-4">
            <h3 className="text-2xl font-bold text-white border-l-4 border-cyan-500 pl-4">Calcolo di tan(75°)</h3>
            <div className="bg-slate-800/60 p-6 rounded-3xl border border-slate-700 space-y-6 math-font shadow-xl">
              <div className="space-y-1">
                <p className="text-cyan-400 font-bold uppercase text-[10px] tracking-widest">1. Scomposizione</p>
                <p className="text-white text-xl font-bold">75° = 45° + 30°</p>
              </div>
              <div className="space-y-4">
                <div className="space-y-1">
                  <p className="text-cyan-400 font-bold uppercase text-[10px] tracking-widest">2. Formula</p>
                  <div className="flex items-center gap-3 text-white text-lg italic">
                    <span className="shrink-0">=</span>
                    <div className="flex flex-col items-center">
                      <span className="px-2 text-sm">tan 45° + tan 30°</span>
                      <div className="w-full h-0.5 bg-slate-500 rounded-full my-1"></div>
                      <span className="px-2 text-sm">1 - tan 45° · tan 30°</span>
                    </div>
                  </div>
                </div>
                <div className="space-y-2 pt-2 border-t border-slate-700/50">
                  <p className="text-cyan-400 font-bold uppercase text-[10px] tracking-widest">3. Sostituzione</p>
                  <div className="flex items-center gap-3 text-white text-lg italic">
                    <span className="shrink-0">=</span>
                    <div className="flex flex-col items-center">
                      <span className="px-2 text-base">1 + (√3 / 3)</span>
                      <div className="w-full h-0.5 bg-slate-400 rounded-full my-1"></div>
                      <span className="px-2 text-base">1 - 1 · (√3 / 3)</span>
                    </div>
                  </div>
                </div>
              </div>
              <div className="p-3 bg-slate-900/80 rounded-2xl border-l-4 border-slate-500">
                <p className="text-[10px] text-slate-300 font-bold uppercase tracking-widest mb-1">Nota</p>
                <p className="text-white text-xs italic">Si procede con la <b>razionalizzazione</b> del denominatore.</p>
              </div>
              <p className="text-white font-black text-3xl animate-pulse">= 2 + √3</p>
            </div>
          </div>
          <div className="bg-slate-900/50 rounded-3xl p-6 border border-slate-800 text-center shadow-lg lg:mt-12">
            <h4 className="text-lg font-bold mb-3 text-cyan-400 flex items-center justify-center gap-2">💡 Info</h4>
            <p className="text-slate-400 text-sm">Usiamo 45° e 30° perché sono angoli fondamentali della goniometria.</p>
          </div>
        </div>
      )
    },
    {
        id: 3,
        type: SlideType.INTERACTIVE,
        title: "Grafica",
        content: (
            <div className="flex flex-col gap-6 items-center justify-center h-full">
                <p className="text-center text-slate-300 font-light text-sm">Muovi lo slider per vedere il segmento Tangente rosso.</p>
                <InteractiveUnitCircle />
            </div>
        )
    },
    {
      id: 4,
      type: SlideType.EXERCISE,
      title: "Esercizio",
      content: (
        <div className="space-y-6">
          <div className="bg-indigo-900/20 p-6 rounded-3xl border border-indigo-500/30 shadow-md">
            <h3 className="text-xl font-bold text-indigo-300 mb-2 text-center">Esercizio Svolto</h3>
            <p className="text-lg math-font italic text-slate-100 text-center">Dati tan α = 1/2 e tan β = 1/3, quanto vale tan(α + β)?</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="p-4 bg-slate-800/60 rounded-2xl border-t-2 border-cyan-500 text-center">
              <span className="text-[10px] uppercase text-slate-500 font-bold">Num.</span>
              <p className="text-white">1/2+1/3 = <span className="text-cyan-400">5/6</span></p>
            </div>
            <div className="p-4 bg-slate-800/60 rounded-2xl border-t-2 border-purple-500 text-center">
              <span className="text-[10px] uppercase text-slate-500 font-bold">Den.</span>
              <p className="text-white">1-(1/2·1/3) = <span className="text-purple-400">5/6</span></p>
            </div>
            <div className="p-4 bg-slate-800/60 rounded-2xl border-t-2 border-green-500 text-center">
              <span className="text-[10px] uppercase text-slate-500 font-bold">Risultato</span>
              <p className="text-white font-bold text-2xl">1</p>
            </div>
          </div>
        </div>
      )
    },
    {
      id: 5,
      type: SlideType.BONUS,
      title: "Gioco",
      content: (
        <div className="space-y-4">
          <div className="text-center">
            <h3 className="text-2xl font-black bg-gradient-to-r from-cyan-400 to-pink-400 bg-clip-text text-transparent uppercase">Tangent Runner 🏃‍♂️</h3>
            <p className="text-slate-400 text-xs">Rispondi bene per potenziare il tuo stickman!</p>
          </div>
          <div className="transform scale-[0.85] md:scale-100 origin-top">
            <TangentRunner />
          </div>
        </div>
      )
    }
  ];

  return (
    <div className="min-h-screen bg-slate-950 flex flex-col items-center justify-center p-2 md:p-8 touch-none">
      <main className="w-full max-w-5xl bg-slate-900/60 backdrop-blur-xl rounded-[2rem] border border-slate-800 shadow-2xl flex flex-col h-[92vh] md:h-[85vh] overflow-hidden relative">
        
        {/* Header */}
        <header className="px-4 py-4 flex justify-between items-center border-b border-slate-800 bg-slate-900/40">
          <div className="flex items-center gap-1.5">
            <div className="w-2.5 h-2.5 bg-red-500 rounded-full"></div>
            <div className="w-2.5 h-2.5 bg-yellow-500 rounded-full"></div>
            <div className="w-2.5 h-2.5 bg-green-500 rounded-full"></div>
          </div>
          <h2 className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">
             Slide {currentSlide + 1} / {slides.length}
          </h2>
          <button 
            onClick={() => setShowShareModal(true)}
            className="text-[10px] bg-cyan-600/20 text-cyan-400 border border-cyan-500/30 px-3 py-1 rounded-full hover:bg-cyan-500 hover:text-white transition-all font-bold"
          >
            GUIDA EMAIL 📧
          </button>
        </header>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-4 md:p-10 scrollbar-hide">
          <div key={currentSlide} className="animate-in fade-in zoom-in-95 duration-300 h-full">
             {slides[currentSlide].content}
          </div>
        </div>

        {/* Footer */}
        <footer className="px-4 py-4 border-t border-slate-800 flex justify-between items-center bg-slate-900/40">
          <button 
            onClick={handlePrev}
            disabled={currentSlide === 0}
            className="px-4 py-2 text-slate-400 disabled:opacity-20 font-bold text-xs"
          >
            ← INDIETRO
          </button>
          <div className="flex gap-1">
            {slides.map((_, idx) => (
              <div key={idx} className={`h-1 rounded-full transition-all ${idx === currentSlide ? 'w-6 bg-cyan-500' : 'w-1.5 bg-slate-700'}`} />
            ))}
          </div>
          <button 
            onClick={handleNext}
            disabled={currentSlide === slides.length - 1}
            className="px-5 py-2 bg-cyan-600 text-white rounded-xl font-bold text-xs disabled:opacity-20 shadow-lg"
          >
            {currentSlide === slides.length - 1 ? 'FINE' : 'AVANTI →'}
          </button>
        </footer>

        {/* Modal Condivisione Semplificato */}
        {showShareModal && (
          <div className="absolute inset-0 z-[100] bg-slate-950/95 backdrop-blur-xl flex items-center justify-center p-4 animate-in fade-in duration-300">
            <div className="bg-slate-900 border border-slate-700 rounded-[2.5rem] p-6 md:p-10 max-w-lg w-full shadow-2xl relative overflow-y-auto max-h-[90vh]">
              <button onClick={() => setShowShareModal(false)} className="absolute top-6 right-6 text-slate-500 hover:text-white text-3xl">&times;</button>
              
              <h3 className="text-2xl font-black text-cyan-400 mb-6 uppercase tracking-tight">Come inviarlo via Email</h3>
              
              <div className="space-y-6 text-slate-300">
                <section className="space-y-3">
                  <h4 className="text-white font-bold flex items-center gap-2 text-lg">
                    <span className="bg-cyan-600 text-xs px-2 py-1 rounded">1</span> 
                    Prepara il pacchetto (ZIP)
                  </h4>
                  <p className="text-sm leading-relaxed">
                    Metti tutti i file della presentazione in una cartella, cliccaci sopra con il tasto destro e scegli <b>"Comprimi"</b> o <b>"Crea ZIP"</b>. Diventerà un unico file pronto da allegare.
                  </p>
                </section>

                <section className="space-y-3">
                  <h4 className="text-white font-bold flex items-center gap-2 text-lg">
                    <span className="bg-cyan-600 text-xs px-2 py-1 rounded">2</span> 
                    Cosa scriverai nell'email?
                  </h4>
                  <div className="p-4 bg-slate-800 rounded-2xl border border-slate-700 text-xs font-mono italic">
                    "Ciao! Ti allego la presentazione goniometrica. Per vederla: scarica lo ZIP, estrai i file e clicca su <b>index.html</b>."
                  </div>
                </section>

                <section className="space-y-3 bg-cyan-900/20 p-5 rounded-3xl border border-cyan-500/30">
                  <h4 className="text-cyan-400 font-bold text-sm uppercase tracking-widest">Guida per chi riceve da iPhone:</h4>
                  <ul className="text-xs space-y-2 list-disc list-inside">
                    <li>Salva l'allegato nell'app <b>"File"</b>.</li>
                    <li>Tocca il file ZIP (l'iPhone lo "estrarre" creando una cartella).</li>
                    <li>Entra nella cartella e tocca <b>index.html</b> per giocare!</li>
                  </ul>
                </section>
              </div>

              <button 
                onClick={() => setShowShareModal(false)}
                className="w-full mt-8 py-5 bg-gradient-to-r from-cyan-600 to-blue-600 text-white rounded-3xl font-black text-lg uppercase shadow-xl hover:scale-105 transition-all"
              >
                Tutto chiaro!
              </button>
            </div>
          </div>
        )}
      </main>
    </div>
  );
};

export default App;
