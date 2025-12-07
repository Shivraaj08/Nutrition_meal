import React, { useState } from 'react';
import { GeneratedImage } from '../types';
import { Download, Maximize2, X } from 'lucide-react';

interface ImageResultProps {
  image: GeneratedImage | null;
  isLoading: boolean;
}

export const ImageResult: React.FC<ImageResultProps> = ({ image, isLoading }) => {
  const [isFullscreen, setIsFullscreen] = useState(false);

  if (isLoading) {
    return (
      <div className="w-full aspect-square md:aspect-[4/3] rounded-2xl bg-sage-100/50 animate-pulse flex flex-col items-center justify-center text-sage-400 border border-sage-200">
        <div className="w-16 h-16 rounded-full border-4 border-sage-200 border-t-sage-400 animate-spin mb-4"></div>
        <p className="font-medium text-sage-500">Creating your masterpiece...</p>
        <p className="text-sm text-sage-400 mt-2">This usually takes about 5-10 seconds</p>
      </div>
    );
  }

  if (!image) {
    return (
      <div className="w-full aspect-square md:aspect-[4/3] rounded-2xl bg-white border-2 border-dashed border-sage-200 flex flex-col items-center justify-center text-sage-400 p-8 text-center">
        <div className="w-20 h-20 bg-sage-50 rounded-full flex items-center justify-center mb-4 text-sage-300">
            <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="18" height="18" x="3" y="3" rx="2" ry="2"/><circle cx="9" cy="9" r="2"/><path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21"/></svg>
        </div>
        <h3 className="text-lg font-medium text-sage-600 mb-1">No Image Yet</h3>
        <p className="text-sm text-sage-400 max-w-xs">
          Enter a description and click generate to visualize a healthy meal.
        </p>
      </div>
    );
  }

  return (
    <>
      <div className="group relative w-full rounded-2xl overflow-hidden shadow-xl ring-1 ring-sage-900/5 transition-all duration-500">
        <img 
          src={image.url} 
          alt={image.prompt} 
          className="w-full h-auto object-cover transition-transform duration-700 hover:scale-105"
        />
        
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-between p-6">
          <button 
            onClick={() => setIsFullscreen(true)}
            className="p-2 bg-white/20 backdrop-blur-md rounded-full text-white hover:bg-white/40 transition-colors"
            title="View Fullscreen"
          >
            <Maximize2 size={20} />
          </button>
          
          <a 
            href={image.url} 
            download={`nutrivision-${image.timestamp}.png`}
            className="flex items-center gap-2 px-4 py-2 bg-white rounded-full text-sage-900 font-medium shadow-lg hover:bg-sage-50 transition-colors"
          >
            <Download size={18} />
            Download
          </a>
        </div>
      </div>

      {/* Fullscreen Modal */}
      {isFullscreen && (
        <div className="fixed inset-0 z-50 bg-black/90 backdrop-blur-sm flex items-center justify-center p-4 md:p-8 animate-in fade-in duration-200">
          <button 
            onClick={() => setIsFullscreen(false)}
            className="absolute top-4 right-4 p-3 bg-white/10 rounded-full text-white hover:bg-white/20 transition-colors z-10"
          >
            <X size={24} />
          </button>
          <img 
            src={image.url} 
            alt={image.prompt} 
            className="max-w-full max-h-full object-contain rounded-lg shadow-2xl"
          />
          <div className="absolute bottom-8 left-1/2 -translate-x-1/2 px-6 py-3 bg-black/50 backdrop-blur-md rounded-full text-white/90 text-sm font-light max-w-[90vw] truncate">
            {image.prompt}
          </div>
        </div>
      )}
    </>
  );
};