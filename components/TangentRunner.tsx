
import React, { useState, useEffect } from 'react';

const QUESTIONS = [
  { 
    q: "Calcola tan(75°) usando 45°+30°", 
    a: "2 + √3",
    options: ["2 + √3", "2 - √3", "√3 / 2", "1"]
  },
  { 
    q: "Semplifica: (tan 10° + tan 20°) / (1 - tan 10° tan 20°)", 
    a: "tan(30°)",
    options: ["tan(30°)", "tan(10°)", "tan(20°)", "1"]
  },
  { 
    q: "Valore esatto di tan(15°)", 
    a: "2 - √3",
    options: ["2 - √3", "2 + √3", "√3 - 1", "0.5"]
  },
  { 
    q: "Se tan α = 2 e tan β = 3, quanto vale tan(α + β)?", 
    a: "-1",
    options: ["-1", "1", "5", "0"]
  },
  { 
    q: "Qual è il limite di tan(x) per x che tende a 90° da sinistra?", 
    a: "+∞",
    options: ["+∞", "-∞", "0", "1"]
  },
  { 
    q: "Semplifica tan(α - 45°)", 
    a: "(tan α - 1) / (tan α + 1)",
    options: ["(tan α - 1) / (tan α + 1)", "(tan α + 1) / (tan α - 1)", "tan α - 1", "1"]
  }
];

const Stickman: React.FC<{ color: string, scale: number, isRunning: boolean, hasCrown?: boolean, isAttacking?: boolean }> = ({ color, scale, isRunning, hasCrown, isAttacking }) => {
  return (
    <div className={`relative transition-all duration-500 flex flex-col items-center ${isAttacking ? 'animate-attack' : ''}`} style={{ transform: `scale(${scale})` }}>
      {hasCrown && <div className="absolute -top-20 text-6xl animate-bounce z-50 drop-shadow-lg">👑</div>}
      
      {/* Testa */}
      <div className="w-10 h-10 rounded-full border-4 border-black/20 mb-1" style={{ backgroundColor: color }}></div>
      
      {/* Tronco */}
      <div className="w-2.5 h-14 rounded-full" style={{ backgroundColor: color }}></div>
      
      {/* Braccia */}
      <div className={`absolute top-10 w-14 h-2 rounded-full origin-center ${isRunning ? 'animate-arms' : ''}`} style={{ backgroundColor: color }}></div>
      
      {/* Gambe */}
      <div className="flex gap-4 -mt-1">
        <div className={`w-2.5 h-12 rounded-full origin-top ${isRunning ? 'animate-leg-l' : ''}`} style={{ backgroundColor: color }}></div>
        <div className={`w-2.5 h-12 rounded-full origin-top ${isRunning ? 'animate-leg-r' : ''}`} style={{ backgroundColor: color }}></div>
      </div>

      <style>{`
        @keyframes arms {
          0%, 100% { transform: rotate(-25deg); }
          50% { transform: rotate(25deg); }
        }
        @keyframes leg-l {
          0%, 100% { transform: rotate(-35deg); }
          50% { transform: rotate(35deg); }
        }
        @keyframes leg-r {
          0%, 100% { transform: rotate(35deg); }
          50% { transform: rotate(-35deg); }
        }
        @keyframes attack {
          0%, 100% { transform: scale(1.1) translateX(0); }
          50% { transform: scale(1.1) translateX(25px); }
        }
        .animate-arms { animation: arms 0.3s infinite linear; }
        .animate-leg-l { animation: leg-l 0.3s infinite linear; }
        .animate-leg-r { animation: leg-r 0.3s infinite linear; }
        .animate-attack { animation: attack 0.4s infinite ease-in-out; }
      `}</style>
    </div>
  );
};

const TangentRunner: React.FC = () => {
  const [gameState, setGameState] = useState<'start' | 'running' | 'at_gate' | 'boss_approach' | 'battle' | 'result'>('start');
  const [angle, setAngle] = useState(1);
  const [qIndex, setQIndex] = useState(0);
  const [feedback, setFeedback] = useState<'correct' | 'wrong' | null>(null);
  const [battleResult, setBattleResult] = useState<'win' | 'draw' | 'lose' | null>(null);
  
  const currentTan = Math.tan(angle * Math.PI / 180);
  const bossTan = Math.tan(85 * Math.PI / 180);

  const getScale = (val: number) => 0.6 + Math.log1p(Math.abs(val)) * 0.45;
  const playerScale = getScale(currentTan);
  const bossScale = getScale(bossTan);

  const startRunning = () => {
    setGameState('running');
    setTimeout(() => {
      setGameState('at_gate');
    }, 2000);
  };

  const handleAnswer = (isCorrect: boolean) => {
    if (isCorrect) {
      setFeedback('correct');
      setAngle(prev => Math.min(89, prev + 15)); // Incremento calibrato per arrivare vicino a 89
    } else {
      setFeedback('wrong');
    }

    setTimeout(() => {
      setFeedback(null);
      if (qIndex < QUESTIONS.length - 1) {
        setQIndex(prev => prev + 1);
        startRunning();
      } else {
        setGameState('boss_approach');
        setTimeout(() => setGameState('battle'), 2500);
        setTimeout(() => {
          const diff = Math.abs(currentTan) - Math.abs(bossTan);
          if (diff > 0.1) setBattleResult('win');
          else if (Math.abs(diff) <= 0.1) setBattleResult('draw');
          else setBattleResult('lose');
          setGameState('result');
        }, 5000);
      }
    }, 1000);
  };

  const reset = () => {
    setGameState('start');
    setAngle(1);
    setQIndex(0);
    setBattleResult(null);
  };

  return (
    <div className="relative w-full h-[620px] bg-[#7dd3fc] rounded-[3rem] overflow-hidden border-[12px] border-[#0284c7] shadow-[0_20px_50px_rgba(0,0,0,0.3)] perspective-[1500px]">
      
      <div className="absolute inset-0 flex flex-col items-center justify-end pb-20 pointer-events-none overflow-hidden">
        
        {/* Cielo */}
        <div className="absolute top-0 w-full h-1/2 bg-gradient-to-b from-[#0ea5e9] to-[#bae6fd]">
          <div className="absolute top-10 left-[10%] w-32 h-10 bg-white/40 rounded-full blur-xl"></div>
          <div className="absolute top-24 left-[70%] w-48 h-12 bg-white/30 rounded-full blur-2xl"></div>
        </div>

        {/* Mare / Base */}
        <div className="absolute bottom-0 w-full h-1/2 bg-[#0369a1]"></div>

        {/* LA STRADA 3D */}
        <div 
          className="absolute w-[150%] h-[3000px] bg-[#334155] border-x-[40px] border-[#fbbf24]"
          style={{ 
            transform: 'rotateX(75deg) translateY(600px)',
            backgroundImage: `
              linear-gradient(90deg, transparent 48%, rgba(255,255,255,0.3) 48%, rgba(255,255,255,0.3) 52%, transparent 52%),
              linear-gradient(rgba(255,255,255,0.05) 2px, transparent 2px)
            `,
            backgroundSize: '100% 100px, 100% 80px',
            animation: (gameState === 'running' || gameState === 'boss_approach') ? 'scrollRoad 0.4s linear infinite' : 'none',
            boxShadow: '0 0 100px rgba(0,0,0,0.5)'
          }}
        />

        {/* IL CANCELLO / BLOCCO DOMANDA */}
        {gameState === 'at_gate' && (
          <div className="absolute top-1/4 w-full flex justify-center animate-in slide-in-from-top-40 duration-700 z-10">
             <div className="w-[80%] h-64 border-[15px] border-[#fbbf24] bg-white/20 rounded-t-[4rem] flex items-center justify-center backdrop-blur-md shadow-2xl">
                <div className="luckiest-font text-white text-[12rem] opacity-30 select-none">?</div>
             </div>
          </div>
        )}

        {/* BOSS FINALE */}
        {(gameState === 'boss_approach' || gameState === 'battle' || gameState === 'result') && (
          <div 
            className={`absolute transition-all duration-[2500ms] flex flex-col items-center z-10 ${gameState === 'boss_approach' ? '-translate-y-[800px]' : 'translate-y-[40px]'}`}
            style={{ opacity: (gameState === 'result' && (battleResult === 'win' || battleResult === 'draw')) ? 0 : 1 }}
          >
            <div className="luckiest-font text-white text-2xl drop-shadow-md mb-2 bg-red-600 px-6 py-2 rounded-full border-4 border-white transform scale-90">BOSS: tan(85°)</div>
            <div className="relative">
               <div className="absolute -top-8 -left-6 w-8 h-12 bg-slate-900 rounded-full rotate-[-35deg] [clip-path:polygon(50%_0%,0%_100%,100%_100%)]"></div>
               <div className="absolute -top-8 -right-6 w-8 h-12 bg-slate-900 rounded-full rotate-[35deg] [clip-path:polygon(50%_0%,0%_100%,100%_100%)]"></div>
               <Stickman color="#be185d" scale={bossScale} isRunning={false} isAttacking={gameState === 'battle'} />
            </div>
          </div>
        )}

        {/* PLAYER STICKMAN */}
        <div 
          className={`relative z-20 flex flex-col items-center transition-all duration-1000 ${gameState === 'battle' ? '-translate-y-[180px]' : ''}`}
          style={{ 
            opacity: (gameState === 'result' && (battleResult === 'lose' || battleResult === 'draw')) ? 0 : 1,
            transform: `translateY(${gameState === 'at_gate' ? '20px' : '0'})`
          }}
        >
          {/* Info sopra il personaggio */}
          <div className="mb-6 flex flex-col items-center">
            <div className="luckiest-font text-white text-2xl drop-shadow-lg mb-1 tracking-wider">tan({angle.toFixed(0)}°)</div>
            <div className="bg-white/95 px-5 py-1.5 rounded-full border-2 border-[#0ea5e9] shadow-xl">
               <span className="luckiest-font text-[#0ea5e9] text-xl">POWER: {currentTan.toFixed(2)}</span>
            </div>
          </div>
          
          <Stickman 
            color="#facc15" 
            scale={playerScale} 
            isRunning={gameState === 'running' || gameState === 'boss_approach'} 
            hasCrown={battleResult === 'win' && gameState === 'result'}
            isAttacking={gameState === 'battle'}
          />

          <div className="absolute -bottom-4 w-24 h-6 bg-black/20 rounded-[100%] blur-md transform scale-x-150"></div>
        </div>
      </div>

      {/* UI INTERACTIVA OVERLAY */}
      <div className="absolute inset-0 z-50 flex flex-col items-center justify-center p-8 bg-black/5">
        
        {gameState === 'start' && (
          <div className="text-center space-y-10 animate-in zoom-in duration-500 bg-white/95 p-14 rounded-[4rem] border-[12px] border-[#fbbf24] shadow-[0_30px_60px_rgba(0,0,0,0.4)]">
            <h3 className="luckiest-font text-7xl text-[#0ea5e9] leading-none drop-shadow-sm uppercase">
              TANGENT<br/><span className="text-[#f59e0b]">RUNNER 3D</span>
            </h3>
            <p className="text-slate-500 font-black text-xl uppercase tracking-widest">Sfide Particolari: Arriva a tan(85°)!</p>
            <button 
              onClick={startRunning}
              className="px-20 py-8 bg-[#22c55e] hover:bg-[#16a34a] text-white luckiest-font text-4xl rounded-full shadow-[0_15px_0_#15803d] transition-all hover:translate-y-2 active:shadow-none active:translate-y-5 uppercase tracking-wider"
            >
              Let's Run!
            </button>
          </div>
        )}

        {gameState === 'at_gate' && !feedback && (
          <div className="bg-white p-12 rounded-[4rem] shadow-2xl w-full max-w-2xl border-b-[16px] border-gray-200 animate-in slide-in-from-bottom-32">
            <div className="text-center mb-8">
              <span className="bg-[#fbbf24] text-white px-10 py-2.5 rounded-full luckiest-font text-2xl uppercase tracking-widest shadow-md italic">Challenge {qIndex + 1}</span>
            </div>
            <h4 className="text-4xl font-black text-slate-800 mb-12 text-center leading-tight tracking-tight px-4">{QUESTIONS[qIndex].q}</h4>
            <div className="grid grid-cols-2 gap-5">
              {QUESTIONS[qIndex].options.map((opt, i) => (
                <button 
                  key={i}
                  onClick={() => handleAnswer(opt === QUESTIONS[qIndex].a)}
                  className="w-full py-6 px-4 bg-[#f0f9ff] hover:bg-[#bae6fd] text-[#0369a1] font-black text-2xl text-center rounded-[2.5rem] border-4 border-[#bae6fd] transition-all hover:scale-[1.03] active:scale-95 shadow-lg"
                >
                  {opt}
                </button>
              ))}
            </div>
          </div>
        )}

        {feedback && (
          <div className={`luckiest-font text-[10rem] italic drop-shadow-[0_10px_0_rgba(0,0,0,0.5)] animate-bounce ${feedback === 'correct' ? 'text-[#22c55e]' : 'text-[#ef4444]'}`}>
            {feedback === 'correct' ? 'BOOM!' : 'NOOO!'}
          </div>
        )}

        {gameState === 'battle' && (
          <div className="luckiest-font text-[12rem] text-white italic drop-shadow-[0_15px_0_rgba(0,0,0,0.5)] animate-pulse uppercase tracking-tighter">
            FIGHT!
          </div>
        )}

        {gameState === 'result' && (
          <div className="text-center space-y-10 animate-in zoom-in duration-700 bg-white p-16 rounded-[5rem] shadow-[0_40px_80px_rgba(0,0,0,0.5)] border-b-[20px] border-gray-200">
            <h3 className={`luckiest-font text-8xl uppercase leading-none tracking-tighter ${battleResult === 'win' ? 'text-[#22c55e]' : battleResult === 'draw' ? 'text-[#f59e0b]' : 'text-[#ef4444]'}`}>
              {battleResult === 'win' ? 'VICTORY!' : 
               battleResult === 'draw' ? 'STALEMATE!' : 'DEFEATED!'}
            </h3>
            <div className="flex items-center justify-center gap-12 py-8 border-y-4 border-dashed border-slate-100">
              <div className="text-center">
                <p className="text-slate-400 font-black uppercase text-sm mb-2 tracking-widest">PLAYER</p>
                <p className="luckiest-font text-6xl text-[#0ea5e9]">{currentTan.toFixed(2)}</p>
              </div>
              <div className="text-slate-200 luckiest-font text-4xl italic px-4">VS</div>
              <div className="text-center">
                <p className="text-slate-400 font-black uppercase text-sm mb-2 tracking-widest">BOSS</p>
                <p className="luckiest-font text-6xl text-[#ef4444]">{bossTan.toFixed(2)}</p>
              </div>
            </div>
            <button 
              onClick={reset}
              className="w-full py-8 bg-[#0ea5e9] hover:bg-[#0284c7] text-white luckiest-font text-4xl rounded-[3rem] shadow-[0_12px_0_#0369a1] transition-all active:shadow-none active:translate-y-4 uppercase tracking-widest"
            >
              Try Again!
            </button>
          </div>
        )}
      </div>

      <style>{`
        @keyframes scrollRoad {
          from { background-position: center 0, center 0; }
          to { background-position: center 0, center 80px; }
        }
      `}</style>
    </div>
  );
};

export default TangentRunner;
