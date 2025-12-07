import React, { useState } from 'react';
import { Header } from './components/Header';
import { Controls } from './components/Controls';
import { ImageResult } from './components/ImageResult';
import { generateMealImage } from './services/geminiService';
import { GeneratedImage, AspectRatio } from './types';
import { AlertCircle, GraduationCap } from 'lucide-react';

const App: React.FC = () => {
  const [prompt, setPrompt] = useState<string>("Aesthetic healthy meal plate with vegetables, fruits, and grains. Soft lighting, high-quality photo.");
  const [aspectRatio, setAspectRatio] = useState<AspectRatio>(AspectRatio.SQUARE);
  const [image, setImage] = useState<GeneratedImage | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const handleGenerate = async () => {
    if (!prompt.trim()) return;

    setIsLoading(true);
    setError(null);

    try {
      const imageUrl = await generateMealImage(prompt, aspectRatio);
      setImage({
        url: imageUrl,
        prompt: prompt,
        timestamp: Date.now()
      });
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong while generating the image.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-sage-50 text-sage-900 font-sans selection:bg-sage-200">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
        <Header />

        <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Controls Section */}
          <div className="lg:col-span-5 space-y-6">
            <Controls 
              prompt={prompt}
              setPrompt={setPrompt}
              aspectRatio={aspectRatio}
              setAspectRatio={setAspectRatio}
              onGenerate={handleGenerate}
              isLoading={isLoading}
            />
            
            {/* Guidelines / Tips */}
            <div className="hidden lg:block p-6 rounded-2xl bg-white/40 border border-sage-100 text-sm text-sage-600">
              <h3 className="font-semibold text-sage-800 mb-2 flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-sage-400"></span>
                Pro Tips for Aesthetic Plates
              </h3>
              <ul className="space-y-2 list-disc list-inside opacity-90 pl-1">
                <li>Mention "soft lighting" or "golden hour" for warmth.</li>
                <li>Use keywords like "fresh", "organic", "colorful".</li>
                <li>Specify the angle (e.g., "flat lay", "overhead", "macro").</li>
                <li>Add textures like "wooden table", "linen napkin".</li>
              </ul>
            </div>

            {/* Student Importance Section */}
            <div className="hidden lg:block p-6 rounded-2xl bg-white/40 border border-sage-100 text-sm text-sage-600">
              <h3 className="font-semibold text-sage-800 mb-2 flex items-center gap-2">
                <GraduationCap className="w-4 h-4 text-sage-500" />
                Fuel for Success
              </h3>
              <p className="leading-relaxed opacity-90">
                Healthy meals are the foundation of academic performance. A balanced diet rich in whole grains, vegetables, and proteins enhances memory, sharpens concentration, and provides the sustained energy students need to excel in their studies.
              </p>
            </div>
          </div>

          {/* Result Section */}
          <div className="lg:col-span-7">
            {error && (
              <div className="mb-6 p-4 rounded-xl bg-red-50 border border-red-100 text-red-700 flex items-start gap-3 animate-in slide-in-from-top-2">
                <AlertCircle className="w-5 h-5 flex-shrink-0 mt-0.5" />
                <div className="flex-1 text-sm">{error}</div>
                <button onClick={() => setError(null)} className="text-red-400 hover:text-red-600">✕</button>
              </div>
            )}
            
            <ImageResult image={image} isLoading={isLoading} />
          </div>
          
           {/* Mobile Tips & Info */}
           <div className="lg:hidden col-span-1 space-y-4">
             <div className="p-6 rounded-2xl bg-white/40 border border-sage-100 text-sm text-sage-600">
                <h3 className="font-semibold text-sage-800 mb-2">Pro Tips</h3>
                <p>Try adding "soft lighting", "wooden table", or "overhead shot" to your prompt for better results.</p>
              </div>

              <div className="p-6 rounded-2xl bg-white/40 border border-sage-100 text-sm text-sage-600">
                <h3 className="font-semibold text-sage-800 mb-2 flex items-center gap-2">
                  <GraduationCap className="w-4 h-4 text-sage-500" />
                  Fuel for Success
                </h3>
                <p className="opacity-90">
                   A balanced diet enhances memory and concentration—essential tools for every student's academic journey.
                </p>
              </div>
            </div>
        </div>
      </div>
      
      <footer className="mt-12 py-6 text-center text-sage-400 text-sm">
        <p>© {new Date().getFullYear()} NutriVision. Powered by Gemini.</p>
      </footer>
    </div>
  );
};

export default App;