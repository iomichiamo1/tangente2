
import React, { useEffect, useRef, useState } from 'react';

const TangentArt: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [alpha, setAlpha] = useState(30);
  const [beta, setBeta] = useState(15);
  const requestRef = useRef<number>(0);
  const timeRef = useRef<number>(0);

  const draw = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const { width, height } = canvas;
    ctx.clearRect(0, 0, width, height);
    
    // Calcolo della formula di addizione per determinare le proprietà del pattern
    const radA = (alpha * Math.PI) / 180;
    const radB = (beta * Math.PI) / 180;
    const tanSum = (Math.tan(radA) + Math.tan(radB)) / (1 - Math.tan(radA) * Math.tan(radB));
    
    // Parametri artistici derivati dalla matematica
    const points = Math.max(3, Math.min(100, Math.abs(Math.floor(tanSum * 10))));
    const radius = Math.min(width, height) * 0.35;
    const centerX = width / 2;
    const centerY = height / 2;

    timeRef.current += 0.01;
    const t = timeRef.current;

    ctx.save();
    ctx.translate(centerX, centerY);
    ctx.rotate(t * 0.2);

    // Disegno del Mandala
    for (let i = 0; i < points; i++) {
      const angle = (i / points) * Math.PI * 2;
      const x = Math.cos(angle + t) * radius;
      const y = Math.sin(angle * (tanSum || 1) + t) * radius;

      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(x, y);
      
      // Colore dinamico basato sul valore della tangente
      const hue = (Math.abs(tanSum) * 50 + i * (360 / points)) % 360;
      ctx.strokeStyle = `hsla(${hue}, 80%, 60%, 0.6)`;
      ctx.lineWidth = 2;
      ctx.stroke();

      // Piccole sfere ai vertici
      ctx.beginPath();
      ctx.arc(x, y, 4, 0, Math.PI * 2);
      ctx.fillStyle = `hsla(${hue}, 90%, 70%, 1)`;
      ctx.fill();
    }

    ctx.restore();
    requestRef.current = requestAnimationFrame(draw);
  };

  useEffect(() => {
    requestRef.current = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(requestRef.current);
  }, [alpha, beta]);

  return (
    <div className="flex flex-col items-center gap-6 w-full">
      <div className="relative group">
        <canvas 
          ref={canvasRef} 
          width={500} 
          height={400} 
          className="bg-slate-950 rounded-[2rem] border-2 border-slate-800 shadow-inner max-w-full"
        />
        <div className="absolute top-4 left-4 bg-black/60 backdrop-blur-md px-4 py-2 rounded-full border border-white/10 text-[10px] uppercase tracking-widest text-cyan-400 font-bold">
          Visualizzatore di Armonie: tan({alpha}°+{beta}°) ≈ {Math.abs(alpha+beta) === 90 ? "∞" : ((Math.tan(alpha*Math.PI/180)+Math.tan(beta*Math.PI/180))/(1-Math.tan(alpha*Math.PI/180)*Math.tan(beta*Math.PI/180))).toFixed(2)}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 w-full max-w-2xl bg-slate-800/30 p-8 rounded-3xl border border-white/5">
        <div className="space-y-4">
          <label className="flex justify-between text-sm text-slate-300 font-medium">
            Angolo Alfa (α) <span className="text-cyan-400 font-bold">{alpha}°</span>
          </label>
          <input 
            type="range" min="0" max="89" value={alpha} 
            onChange={(e) => setAlpha(parseInt(e.target.value))}
            className="w-full h-1.5 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-cyan-500"
          />
        </div>
        <div className="space-y-4">
          <label className="flex justify-between text-sm text-slate-300 font-medium">
            Angolo Beta (β) <span className="text-pink-400 font-bold">{beta}°</span>
          </label>
          <input 
            type="range" min="0" max="89" value={beta} 
            onChange={(e) => setBeta(parseInt(e.target.value))}
            className="w-full h-1.5 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-pink-500"
          />
        </div>
      </div>
      <p className="text-slate-500 text-xs italic text-center max-w-md">
        Nota come il pattern diventa incredibilmente complesso quando la somma degli angoli si avvicina a 90°, riflettendo l'andamento asintotico della tangente.
      </p>
    </div>
  );
};

export default TangentArt;
