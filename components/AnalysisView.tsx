import React from 'react';
import { AnalysisResult } from '../types';
import RatingChart from './RatingChart';
import { Aperture, Award, Zap, AlertTriangle, CheckCircle2 } from 'lucide-react';

interface AnalysisViewProps {
  result: AnalysisResult;
  imagePreview: string;
  onReset: () => void;
}

const AnalysisView: React.FC<AnalysisViewProps> = ({ result, imagePreview, onReset }) => {
  const getScoreColor = (score: number) => {
    if (score >= 90) return 'text-amber-400'; // Legendary
    if (score >= 80) return 'text-emerald-400'; // Excellent
    if (score >= 70) return 'text-blue-400'; // Good
    if (score >= 50) return 'text-yellow-400'; // Average
    return 'text-red-400'; // Poor
  };

  const getScoreLabel = (score: number) => {
    if (score >= 95) return 'MASTERPIECE';
    if (score >= 90) return 'LEGENDARY';
    if (score >= 80) return 'EXCELLENT';
    if (score >= 70) return 'GOOD';
    if (score >= 60) return 'DECENT';
    return 'SNAPSHOT';
  };

  return (
    <div className="w-full max-w-6xl mx-auto p-4 animate-fade-in">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left Column: Image & Quick Stats */}
        <div className="lg:col-span-5 space-y-6">
          <div className="relative group rounded-2xl overflow-hidden border border-zinc-800 shadow-2xl bg-black">
            <img 
              src={imagePreview} 
              alt="Analyzed" 
              className="w-full h-auto max-h-[600px] object-contain mx-auto"
            />
            <div className="absolute top-4 right-4 bg-black/70 backdrop-blur-md px-4 py-2 rounded-full border border-zinc-700">
               <span className="text-xs text-zinc-400 uppercase tracking-wider font-semibold">Guess</span>
               <div className="text-sm font-mono text-zinc-200">{result.camera_settings_guess}</div>
            </div>
          </div>

          <div className="bg-zinc-900/50 border border-zinc-800 rounded-2xl p-6">
            <h3 className="text-zinc-400 uppercase text-xs font-bold tracking-widest mb-4">Metric Breakdown</h3>
            <div className="space-y-4">
              {Object.entries(result.scores).map(([key, score]) => (
                <div key={key} className="flex items-center justify-between">
                  <span className="capitalize text-zinc-300">{key.replace('_', ' ')}</span>
                  <div className="flex items-center gap-3 w-1/2">
                    <div className="h-2 w-full bg-zinc-800 rounded-full overflow-hidden">
                      <div 
                        className={`h-full rounded-full ${getScoreColor(score as number).replace('text-', 'bg-')}`} 
                        style={{ width: `${score}%` }}
                      />
                    </div>
                    <span className={`font-mono font-bold w-8 text-right ${getScoreColor(score as number)}`}>{score as number}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column: The Critique */}
        <div className="lg:col-span-7 space-y-6">
          
          {/* Header Score Card */}
          <div className="bg-zinc-900 border border-zinc-800 rounded-3xl p-8 flex flex-col md:flex-row items-center justify-between gap-6 relative overflow-hidden">
            <div className="absolute top-0 right-0 p-32 bg-amber-500/5 blur-[100px] rounded-full pointer-events-none"></div>
            
            <div className="text-center md:text-left z-10">
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-2 font-serif">{result.critique_title}</h2>
              <p className="text-amber-500/80 font-medium italic text-lg">"{result.legendary_quote}"</p>
            </div>

            <div className="flex flex-col items-center justify-center z-10 min-w-[140px]">
              <div className="relative">
                <svg className="w-32 h-32 transform -rotate-90">
                  <circle
                    className="text-zinc-800"
                    strokeWidth="8"
                    stroke="currentColor"
                    fill="transparent"
                    r="58"
                    cx="64"
                    cy="64"
                  />
                  <circle
                    className={getScoreColor(result.total_score)}
                    strokeWidth="8"
                    strokeDasharray={365}
                    strokeDashoffset={365 - (365 * result.total_score) / 100}
                    strokeLinecap="round"
                    stroke="currentColor"
                    fill="transparent"
                    r="58"
                    cx="64"
                    cy="64"
                  />
                </svg>
                <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-center">
                  <span className={`text-4xl font-bold ${getScoreColor(result.total_score)}`}>{result.total_score}</span>
                </div>
              </div>
              <span className="mt-2 text-xs font-bold tracking-[0.2em] text-zinc-500">{getScoreLabel(result.total_score)}</span>
            </div>
          </div>

          {/* Analysis Body */}
          <div className="bg-zinc-900/30 border border-zinc-800/50 rounded-2xl p-8 backdrop-blur-sm">
             <div className="flex items-center gap-3 mb-6">
                <Aperture className="w-6 h-6 text-zinc-400" />
                <h3 className="text-xl font-semibold text-zinc-200">The Critic's Lens</h3>
             </div>
             <p className="text-zinc-300 leading-relaxed whitespace-pre-line text-lg font-light">
               {result.critique_body}
             </p>
          </div>

          {/* Radar Chart */}
          <div className="bg-zinc-900/30 border border-zinc-800/50 rounded-2xl p-6">
            <RatingChart scores={result.scores} />
          </div>

          {/* Feedback Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
             <div className="bg-emerald-950/10 border border-emerald-900/30 rounded-2xl p-6">
                <div className="flex items-center gap-2 mb-4 text-emerald-400">
                  <CheckCircle2 className="w-5 h-5" />
                  <h4 className="font-semibold uppercase tracking-wider text-sm">Strengths</h4>
                </div>
                <ul className="space-y-3">
                  {result.strengths.map((item, i) => (
                    <li key={i} className="flex items-start gap-2 text-zinc-300 text-sm">
                      <span className="mt-1.5 w-1 h-1 bg-emerald-500 rounded-full shrink-0"></span>
                      {item}
                    </li>
                  ))}
                </ul>
             </div>

             <div className="bg-amber-950/10 border border-amber-900/30 rounded-2xl p-6">
                <div className="flex items-center gap-2 mb-4 text-amber-400">
                  <AlertTriangle className="w-5 h-5" />
                  <h4 className="font-semibold uppercase tracking-wider text-sm">Room for Growth</h4>
                </div>
                <ul className="space-y-3">
                  {result.weaknesses.map((item, i) => (
                    <li key={i} className="flex items-start gap-2 text-zinc-300 text-sm">
                      <span className="mt-1.5 w-1 h-1 bg-amber-500 rounded-full shrink-0"></span>
                      {item}
                    </li>
                  ))}
                </ul>
             </div>
          </div>

          <button 
            onClick={onReset}
            className="w-full py-4 bg-zinc-800 hover:bg-zinc-700 text-white rounded-xl transition-all duration-200 font-semibold border border-zinc-700 hover:border-zinc-500 flex items-center justify-center gap-2"
          >
            <Zap className="w-4 h-4" />
            Rate Another Photo
          </button>

        </div>
      </div>
    </div>
  );
};

export default AnalysisView;