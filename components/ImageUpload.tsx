import React, { useState, useCallback } from 'react';
import { UploadCloud, Image as ImageIcon, Loader2 } from 'lucide-react';

interface ImageUploadProps {
  onImageSelected: (base64: string, preview: string) => void;
  isAnalyzing: boolean;
}

const ImageUpload: React.FC<ImageUploadProps> = ({ onImageSelected, isAnalyzing }) => {
  const [isDragging, setIsDragging] = useState(false);

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  }, []);

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  }, []);

  const processFile = useCallback((file: File) => {
    if (!file.type.startsWith('image/')) {
      alert('Please upload an image file');
      return;
    }

    const reader = new FileReader();
    reader.onloadend = () => {
      const result = reader.result as string;
      const base64 = result.split(',')[1];
      onImageSelected(base64, result);
    };
    reader.readAsDataURL(file);
  }, [onImageSelected]);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      processFile(e.dataTransfer.files[0]);
    }
  }, [processFile]);

  const handleFileInput = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      processFile(e.target.files[0]);
    }
  }, [processFile]);

  return (
    <div className="w-full max-w-2xl mx-auto px-4">
      <div 
        className={`
          relative border-2 border-dashed rounded-3xl transition-all duration-300 ease-in-out
          flex flex-col items-center justify-center text-center p-12 min-h-[400px]
          ${isDragging 
            ? 'border-amber-500 bg-amber-500/5 shadow-2xl shadow-amber-500/20 scale-[1.02]' 
            : 'border-zinc-700 hover:border-zinc-500 bg-zinc-900/50'
          }
          ${isAnalyzing ? 'opacity-50 pointer-events-none' : 'cursor-pointer'}
        `}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
      >
        <input 
          type="file" 
          accept="image/*" 
          className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
          onChange={handleFileInput}
          disabled={isAnalyzing}
        />
        
        {isAnalyzing ? (
          <div className="flex flex-col items-center gap-4 animate-in fade-in duration-500">
             <div className="relative">
                <div className="w-16 h-16 rounded-full border-4 border-zinc-800 border-t-amber-500 animate-spin"></div>
                <div className="absolute inset-0 flex items-center justify-center">
                   <Loader2 className="w-6 h-6 text-amber-500 animate-pulse" />
                </div>
             </div>
             <div>
                <h3 className="text-xl font-bold text-white mb-1">Developing...</h3>
                <p className="text-zinc-400">The expert is analyzing your shot</p>
             </div>
          </div>
        ) : (
          <div className="space-y-6 pointer-events-none">
            <div className={`
              w-24 h-24 rounded-full bg-zinc-800 flex items-center justify-center mx-auto
              transition-transform duration-300 ${isDragging ? 'scale-110 bg-zinc-700' : ''}
            `}>
              {isDragging ? (
                <UploadCloud className="w-10 h-10 text-amber-500" />
              ) : (
                <ImageIcon className="w-10 h-10 text-zinc-400" />
              )}
            </div>
            
            <div className="space-y-2">
              <h3 className="text-2xl font-bold text-white">
                {isDragging ? 'Drop it here' : 'Upload a Photo'}
              </h3>
              <p className="text-zinc-400 max-w-sm mx-auto">
                Drag & drop or click to select. We support high-res JPG, PNG, and WebP.
              </p>
            </div>

            <div className="inline-block px-4 py-2 rounded-full bg-zinc-800 text-xs font-mono text-zinc-500 border border-zinc-700">
               POWERED BY GEMINI PRO VISION
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ImageUpload;
