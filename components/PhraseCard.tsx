
import React from 'react';
import { PhraseCardProps } from '../types';

export const PhraseCard: React.FC<PhraseCardProps> = ({ phrase, isMarked, onSetMarker, onSpeak, isSpeaking }) => {
  return (
    <div 
      className={`grid grid-cols-[50px_1fr_1fr] gap-x-3 gap-y-2 items-start py-6 px-4 border-b transition-all duration-300 ${
        isMarked ? 'bg-indigo-950/20 border-l-4 border-l-indigo-500' : 'bg-transparent border-slate-800/30 hover:bg-slate-800/10'
      }`}
    >
      {/* Column 1: Actions */}
      <div className="row-span-2 flex flex-col gap-4 items-center pt-1">
        <button 
          onClick={() => onSetMarker?.(phrase.id)}
          className={`transition-all ${isMarked ? 'text-indigo-400 scale-110' : 'text-slate-600 hover:text-indigo-400'}`}
        >
          <svg className="w-5 h-5" fill={isMarked ? "currentColor" : "none"} stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z" />
          </svg>
        </button>
        <button 
          onClick={onSpeak}
          disabled={isSpeaking}
          className={`w-10 h-10 rounded-full flex items-center justify-center transition-all ${
            isSpeaking ? 'bg-[#f97316] shadow-lg shadow-[#f97316]/40' : 'bg-slate-800/60 text-slate-300 hover:bg-[#f97316] hover:text-white'
          }`}
        >
          {isSpeaking ? (
            <div className="flex gap-0.5 items-end h-2.5">
              <div className="w-0.5 bg-white animate-bounce h-1.5" style={{animationDelay: '0ms'}}></div>
              <div className="w-0.5 bg-white animate-bounce h-2.5" style={{animationDelay: '100ms'}}></div>
              <div className="w-0.5 bg-white animate-bounce h-1" style={{animationDelay: '200ms'}}></div>
            </div>
          ) : (
            <svg className="w-5 h-5 ml-0.5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M8 5v14l11-7z" />
            </svg>
          )}
        </button>
      </div>

      {/* Column 2: English & ID */}
      <div className="flex flex-col">
        <span className="text-[10px] font-black text-indigo-500/80 mb-0.5 tracking-tight">
          #{String(phrase.id).padStart(3, '0')}
        </span>
        <div className="flex items-center gap-2">
          <h3 className="text-[14px] font-extrabold text-white leading-tight">
            {phrase.english}
          </h3>
          <span className="text-lg">{phrase.emoji}</span>
        </div>
      </div>

      {/* Column 3: Egyptian Text (Right Aligned) */}
      <div className="flex flex-col items-end text-right">
        <span className="arabic text-[9px] font-bold text-slate-500 mb-0.5">
          المصري
        </span>
        <p className="arabic text-[16px] font-black text-slate-100 leading-tight">
          {phrase.egyptian}
        </p>
      </div>

      {/* Natural Audio Row (Spans full width minus action col) */}
      <div className="col-start-2 col-span-2 mt-1 bg-slate-900/40 p-2 rounded-xl border border-slate-800/50 flex items-center gap-3">
        <span className="text-[8px] font-black text-slate-500 uppercase tracking-widest leading-none">
          NATURAL<br/>AUDIO
        </span>
        <p className="text-[13px] font-black text-[#f97316] italic">
          "{phrase.reduced}"
        </p>
      </div>
    </div>
  );
};
