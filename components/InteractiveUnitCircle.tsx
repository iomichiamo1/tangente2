
import React, { useEffect, useRef, useState } from 'react';
import * as d3 from 'd3';

const InteractiveUnitCircle: React.FC = () => {
  const svgRef = useRef<SVGSVGElement>(null);
  const [angle, setAngle] = useState(45);

  useEffect(() => {
    if (!svgRef.current) return;

    const width = 450;
    const height = 500;
    
    // Zoom dinamico: più l'angolo è alto, più rimpiccioliamo il raggio base per far stare la tangente
    const baseRadius = 120;
    const scaleFactor = angle > 75 ? Math.max(0.2, 1 - (angle - 75) * 0.05) : 1;
    const radius = baseRadius * scaleFactor;
    
    const centerX = width / 2;
    const centerY = height - 100; // Spostiamo il centro in basso per dare spazio verticale alla tangente

    const svg = d3.select(svgRef.current);
    svg.selectAll("*").remove();

    const g = svg.append("g")
      .attr("transform", `translate(${centerX}, ${centerY})`);

    // Assi essenziali
    g.append("line").attr("x1", -width/2).attr("x2", width/2).attr("y1", 0).attr("y2", 0).attr("stroke", "#334155");
    g.append("line").attr("x1", 0).attr("x2", 0).attr("y1", -height + 100).attr("y2", 50).attr("stroke", "#334155");

    // Cerchio Unitario
    g.append("circle")
      .attr("r", radius)
      .attr("fill", "none")
      .attr("stroke", "#475569")
      .attr("stroke-width", 2);

    const rad = (angle * Math.PI) / 180;
    const px = radius * Math.cos(rad);
    const py = -radius * Math.sin(rad);
    const tangentY = -radius * Math.tan(rad);

    // Retta di supporto (prolungamento raggio)
    g.append("line")
      .attr("x1", 0)
      .attr("y1", 0)
      .attr("x2", radius)
      .attr("y2", tangentY)
      .attr("stroke", "#64748b")
      .attr("stroke-dasharray", "4,2");

    // Segmento Tangente (Rosso)
    g.append("line")
      .attr("x1", radius)
      .attr("y1", 0)
      .attr("x2", radius)
      .attr("y2", tangentY)
      .attr("stroke", "#f43f5e")
      .attr("stroke-width", 5)
      .attr("stroke-linecap", "round");

    // Raggio (Azzurro)
    g.append("line")
      .attr("x1", 0)
      .attr("y1", 0)
      .attr("x2", px)
      .attr("y2", py)
      .attr("stroke", "#22d3ee")
      .attr("stroke-width", 4);

    // Punto di intersezione sulla tangente
    g.append("circle")
      .attr("cx", radius)
      .attr("cy", tangentY)
      .attr("r", 4)
      .attr("fill", "#f43f5e");

    // Etichetta valore tangente
    g.append("text")
      .attr("x", radius + 10)
      .attr("y", tangentY / 2)
      .attr("fill", "#fb7185")
      .attr("class", "math-font font-bold italic")
      .style("font-size", "14px")
      .text(angle < 85 ? `tan(${angle}°)` : "");

  }, [angle]);

  return (
    <div className="flex flex-col items-center bg-slate-900 p-6 rounded-3xl border border-slate-800 w-full max-w-lg">
      <h3 className="text-lg font-bold mb-2 text-slate-300">Visualizzazione Grafica</h3>
      
      <svg ref={svgRef} width="450" height="500" className="max-w-full h-auto"></svg>

      <div className="mt-4 w-full bg-slate-800/50 p-6 rounded-2xl">
        <div className="flex justify-between items-center mb-4">
          <span className="text-sm font-medium text-slate-400">Angolo α: <b className="text-cyan-400 text-lg">{angle}°</b></span>
          <span className="text-rose-400 font-mono text-sm">tan(α) = {angle === 90 ? "∞" : Math.tan(angle * Math.PI / 180).toFixed(4)}</span>
        </div>
        
        <input 
          type="range" 
          min="0" 
          max="89" 
          value={angle} 
          onChange={(e) => setAngle(parseInt(e.target.value))}
          className="w-full h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-rose-500"
        />
        
        <div className="mt-4 flex justify-between text-[10px] text-slate-500 uppercase font-bold tracking-widest">
          <span>0° (tan=0)</span>
          <span>89° (tan≈57)</span>
        </div>
      </div>
    </div>
  );
};

export default InteractiveUnitCircle;
