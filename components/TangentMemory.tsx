
import React, { useState, useEffect, useCallback } from 'react';

interface Card {
  id: number;
  content: string;
  pairId: number;
  isFlipped: boolean;
  isMatched: boolean;
}

const MEMORY_PAIRS = [
  { a: "tan(α + β)", b: "(tan α + tan β) / (1 - tan α tan β)" },
  { a: "tan(α - β)", b: "(tan α - tan β) / (1 + tan α tan β)" },
  { a: "tan(45°)", b: "1" },
  { a: "tan(30°)", b: "√3 / 3" },
  { a: "tan(60°)", b: "√3" },
  { a: "tan(0°)", b: "0" },
  { a: "tan(75°)", b: "2 + √3" },
  { a: "tan(15°)", b: "2 - √3" },
];

const TangentMemory: React.FC = () => {
  const [cards, setCards] = useState<Card[]>([]);
  const [flippedIndices, setFlippedIndices] = useState<number[]>([]);
  const [moves, setMoves] = useState(0);
  const [matches, setMatches] = useState(0);

  const initGame = useCallback(() => {
    const shuffledCards: Card[] = [];
    MEMORY_PAIRS.forEach((pair, index) => {
      shuffledCards.push({ id: index * 2, content: pair.a, pairId: index, isFlipped: false, isMatched: false });
      shuffledCards.push({ id: index * 2 + 1, content: pair.b, pairId: index, isFlipped: false, isMatched: false });
    });
    
    // Shuffle
    for (let i = shuffledCards.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [shuffledCards[i], shuffledCards[j]] = [shuffledCards[j], shuffledCards[i]];
    }
    
    setCards(shuffledCards);
    setFlippedIndices([]);
    setMoves(0);
    setMatches(0);
  }, []);

  useEffect(() => {
    initGame();
  }, [initGame]);

  const handleCardClick = (index: number) => {
    if (flippedIndices.length === 2 || cards[index].isFlipped || cards[index].isMatched) return;

    const newFlipped = [...flippedIndices, index];
    setFlippedIndices(newFlipped);

    const newCards = [...cards];
    newCards[index].isFlipped = true;
    setCards(newCards);

    if (newFlipped.length === 2) {
      setMoves(prev => prev + 1);
      const [firstIdx, secondIdx] = newFlipped;
      
      if (cards[firstIdx].pairId === cards[secondIdx].pairId) {
        // Match!
        setTimeout(() => {
          setCards(prev => {
            const updated = [...prev];
            updated[firstIdx].isMatched = true;
            updated[secondIdx].isMatched = true;
            return updated;
          });
          setMatches(prev => prev + 1);
          setFlippedIndices([]);
        }, 600);
      } else {
        // No match
        setTimeout(() => {
          setCards(prev => {
            const updated = [...prev];
            updated[firstIdx].isFlipped = false;
            updated[secondIdx].isFlipped = false;
            return updated;
          });
          setFlippedIndices([]);
        }, 1200);
      }
    }
  };

  return (
    <div className="flex flex-col items-center gap-6 w-full max-w-4xl mx-auto p-4">
      <div className="flex justify-between w-full mb-4 px-4">
        <div className="text-slate-400 font-bold uppercase tracking-widest text-xs">
          Mosse: <span className="text-cyan-400 text-lg ml-2">{moves}</span>
        </div>
        <div className="text-slate-400 font-bold uppercase tracking-widest text-xs">
          Coppie: <span className="text-pink-400 text-lg ml-2">{matches} / {MEMORY_PAIRS.length}</span>
        </div>
        <button 
          onClick={initGame}
          className="px-4 py-1 bg-slate-800 hover:bg-slate-700 text-white text-xs font-bold rounded-full border border-slate-700 transition-colors"
        >
          Ricomincia
        </button>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 w-full">
        {cards.map((card, idx) => (
          <div 
            key={card.id}
            onClick={() => handleCardClick(idx)}
            className={`
              relative h-24 sm:h-32 cursor-pointer transition-all duration-500 preserve-3d
              ${card.isFlipped || card.isMatched ? '[transform:rotateY(180deg)]' : ''}
              ${card.isMatched ? 'opacity-60 scale-95' : 'hover:scale-105'}
            `}
          >
            {/* Retro della carta */}
            <div className="absolute inset-0 backface-hidden bg-slate-800 border-2 border-slate-700 rounded-2xl flex items-center justify-center text-3xl font-bold text-slate-600 shadow-lg">
              ?
            </div>
            
            {/* Fronte della carta */}
            <div className={`
              absolute inset-0 backface-hidden [transform:rotateY(180deg)] 
              ${card.pairId < 2 ? 'bg-cyan-900/40 border-cyan-500/50' : 'bg-slate-700/40 border-slate-500/50'}
              border-2 rounded-2xl flex items-center justify-center p-2 text-center shadow-xl
            `}>
              <span className={`
                math-font italic font-bold text-sm sm:text-base leading-tight
                ${card.isMatched ? 'text-green-400' : 'text-slate-100'}
              `}>
                {card.content}
              </span>
            </div>
          </div>
        ))}
      </div>

      {matches === MEMORY_PAIRS.length && (
        <div className="mt-8 animate-bounce text-2xl font-black text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-orange-500">
          Complimenti! Memoria di Ferro! 🏆
        </div>
      )}

      <style dangerouslySetInnerHTML={{ __html: `
        .preserve-3d { transform-style: preserve-3d; }
        .backface-hidden { backface-visibility: hidden; }
      `}} />
    </div>
  );
};

export default TangentMemory;
