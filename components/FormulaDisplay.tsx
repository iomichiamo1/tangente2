
import React from 'react';

interface FormulaProps {
  lhs: string;
  numerator: string;
  denominator: string;
  subtext?: string;
  highlightColor?: string;
  borderColor?: string;
}

const FormulaDisplay: React.FC<FormulaProps> = ({ 
  lhs, 
  numerator, 
  denominator, 
  subtext, 
  highlightColor = 'text-cyan-400',
  borderColor = 'border-slate-700'
}) => {
  return (
    <div className={`flex flex-col items-center justify-center p-8 bg-slate-800/40 rounded-3xl border ${borderColor} shadow-2xl my-4 backdrop-blur-sm`}>
      <div className="flex items-center gap-4 md:gap-6 math-font italic">
        {/* Lato Sinistro (LHS) */}
        <div className="text-3xl md:text-4xl font-bold text-slate-200">
          {lhs} =
        </div>
        
        {/* Frazione (RHS) */}
        <div className="flex flex-col items-center">
          <div className={`text-2xl md:text-3xl font-bold ${highlightColor} pb-2 px-4`}>
            {numerator}
          </div>
          <div className="w-full h-0.5 bg-slate-500 rounded-full"></div>
          <div className="text-2xl md:text-3xl font-bold text-slate-200 pt-2 px-4">
            {denominator}
          </div>
        </div>
      </div>
      
      {subtext && (
        <div className="mt-6 px-4 py-1 bg-slate-900/50 rounded-full">
          <p className="text-slate-400 text-sm md:text-base text-center italic">
            {subtext}
          </p>
        </div>
      )}
    </div>
  );
};

export default FormulaDisplay;
