import React, { useState } from 'react';
import { Camera, Github, Info } from 'lucide-react';
import ImageUpload from './components/ImageUpload';
import AnalysisView from './components/AnalysisView';
import { analyzeImage } from './services/geminiService';
import { AnalysisResult } from './types';

const App: React.FC = () => {
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [result, setResult] = useState<AnalysisResult | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleImageSelected = async (base64: string, preview: string) => {
    setIsAnalyzing(true);
    setImagePreview(preview);
    setError(null);
    setResult(null);

    try {
      const analysisResult = await analyzeImage(base64);
      setResult(analysisResult);
    } catch (err: any) {
      console.error(err);
      setError("Failed to analyze image. Please try again or check your API key.");
    } finally {
      setIsAnalyzing(false);
    }
  };

  const handleReset = () => {
    setResult(null);
    setImagePreview(null);
    setError(null);
  };

  return (
    <div className="min-h-screen bg-[#09090b] text-zinc-100 flex flex-col font-sans selection:bg-amber-500/30">
      
      {/* Header */}
      <header className="border-b border-zinc-800/50 bg-black/50 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2 cursor-pointer" onClick={handleReset}>
            <div className="w-8 h-8 bg-gradient-to-br from-amber-400 to-amber-600 rounded-lg flex items-center justify-center shadow-lg shadow-amber-500/20">
              <Camera className="w-5 h-5 text-black" />
            </div>
            <span className="font-bold text-xl tracking-tight">Lens<span className="text-amber-500">Pro</span></span>
          </div>
          
          <div className="flex items-center gap-4">
            <a href="#" className="text-zinc-400 hover:text-white transition-colors">
              <Info className="w-5 h-5" />
            </a>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-grow flex flex-col">
        {!result && !imagePreview ? (
          <div className="flex-grow flex flex-col items-center justify-center p-8 animate-in fade-in duration-700">
            <div className="text-center mb-12 max-w-2xl mx-auto">
              <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-b from-white to-zinc-500 bg-clip-text text-transparent tracking-tight">
                Rate my shot.
              </h1>
              <p className="text-xl text-zinc-400 font-light leading-relaxed">
                Get a legendary critique powered by advanced AI vision. 
                <br className="hidden md:block"/>
                Understand composition, lighting, and emotional impact instantly.
              </p>
            </div>
            <ImageUpload onImageSelected={handleImageSelected} isAnalyzing={isAnalyzing} />
          </div>
        ) : (
          <div className="py-8">
            {isAnalyzing ? (
               <div className="flex flex-col items-center justify-center min-h-[60vh] animate-in fade-in zoom-in-95 duration-500">
                  <div className="relative w-full max-w-md aspect-video bg-zinc-900 rounded-2xl overflow-hidden shadow-2xl border border-zinc-800">
                    <img src={imagePreview!} alt="Analyzing" className="w-full h-full object-contain opacity-50" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent"></div>
                    <div className="absolute inset-0 flex items-center justify-center">
                       <div className="text-center">
                          <div className="w-16 h-1 border-2 border-zinc-800 bg-zinc-900 rounded-full overflow-hidden mx-auto mb-4">
                             <div className="h-full bg-amber-500 animate-progress-indeterminate"></div>
                          </div>
                          <p className="text-zinc-300 font-mono text-sm tracking-widest uppercase">Analyzing Pixels...</p>
                       </div>
                    </div>
                  </div>
               </div>
            ) : error ? (
              <div className="flex flex-col items-center justify-center min-h-[50vh] text-center px-4">
                <div className="bg-red-500/10 border border-red-500/20 p-6 rounded-2xl max-w-md">
                   <h3 className="text-red-400 font-bold text-lg mb-2">Analysis Failed</h3>
                   <p className="text-zinc-400 mb-6">{error}</p>
                   <button 
                     onClick={handleReset}
                     className="px-6 py-2 bg-zinc-800 hover:bg-zinc-700 rounded-lg text-white font-medium transition-colors"
                   >
                     Try Again
                   </button>
                </div>
              </div>
            ) : (
              result && <AnalysisView result={result} imagePreview={imagePreview!} onReset={handleReset} />
            )}
          </div>
        )}
      </main>

      <footer className="border-t border-zinc-900 py-8 mt-auto">
         <div className="max-w-6xl mx-auto px-4 flex flex-col md:flex-row items-center justify-between gap-4 text-zinc-500 text-sm">
            <p>© {new Date().getFullYear()} LensPro AI. All rights reserved.</p>
            <div className="flex items-center gap-6">
               <span>Gemini 1.5 Pro</span>
               <span>•</span>
               <span>Privacy Policy</span>
            </div>
         </div>
      </footer>
      
      <style>{`
        @keyframes progress-indeterminate {
          0% { width: 0%; transform: translateX(-100%); }
          50% { width: 50%; transform: translateX(0%); }
          100% { width: 100%; transform: translateX(100%); }
        }
        .animate-progress-indeterminate {
          animation: progress-indeterminate 1.5s infinite linear;
        }
      `}</style>
    </div>
  );
};

export default App;
