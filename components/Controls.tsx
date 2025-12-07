import React from 'react';
import { Button } from './Button';
import { AspectRatio } from '../types';
import { Wand2, Image as ImageIcon } from 'lucide-react';

interface ControlsProps {
  prompt: string;
  setPrompt: (value: string) => void;
  aspectRatio: AspectRatio;
  setAspectRatio: (value: AspectRatio) => void;
  onGenerate: () => void;
  isLoading: boolean;
}

const PRESETS = [
  "Aesthetic healthy meal plate with vegetables, fruits, and grains. Soft lighting, high-quality photo.",
  "Vibrant açai bowl with granola, sliced strawberries, and chia seeds on a marble table.",
  "Grilled salmon with roasted asparagus and quinoa, minimalist plating, natural light.",
  "Fresh avocado toast on sourdough with poached egg and chili flakes, overhead shot.",
  "Colorful vegan buddha bowl with chickpeas, kale, sweet potato, and tahini dressing."
];

export const Controls: React.FC<ControlsProps> = ({
  prompt,
  setPrompt,
  aspectRatio,
  setAspectRatio,
  onGenerate,
  isLoading
}) => {
  return (
    <div className="glass-panel p-6 rounded-2xl shadow-sm space-y-6">
      <div>
        <label htmlFor="prompt" className="block text-sm font-medium text-sage-700 mb-2">
          Describe your meal
        </label>
        <textarea
          id="prompt"
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          className="w-full px-4 py-3 rounded-xl border-sage-200 bg-white/50 focus:bg-white focus:ring-2 focus:ring-sage-500 focus:border-transparent transition-all outline-none resize-none h-32 text-sage-800 placeholder-sage-300"
          placeholder="e.g. A balanced plate with quinoa, roasted chickpeas, and avocado..."
        />
        
        <div className="mt-3 flex flex-wrap gap-2">
          {PRESETS.map((preset, i) => (
            <button
              key={i}
              onClick={() => setPrompt(preset)}
              className="text-xs px-3 py-1.5 rounded-full bg-sage-50 text-sage-600 hover:bg-sage-100 transition-colors border border-sage-100 truncate max-w-[200px]"
              title={preset}
            >
              {preset.split(' ').slice(0, 4).join(' ')}...
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-medium text-sage-700 mb-2">
            Aspect Ratio
          </label>
          <div className="flex bg-sage-50/50 p-1 rounded-lg border border-sage-100">
            {Object.values(AspectRatio).map((ratio) => (
              <button
                key={ratio}
                onClick={() => setAspectRatio(ratio)}
                className={`flex-1 py-2 text-sm font-medium rounded-md transition-all ${
                  aspectRatio === ratio
                    ? 'bg-white text-sage-800 shadow-sm'
                    : 'text-sage-500 hover:text-sage-700'
                }`}
              >
                {ratio}
              </button>
            ))}
          </div>
        </div>

        <div className="flex items-end">
          <Button 
            onClick={onGenerate} 
            isLoading={isLoading} 
            className="w-full"
            disabled={!prompt.trim()}
          >
            <Wand2 size={18} className="mr-1" />
            Generate Plate
          </Button>
        </div>
      </div>
    </div>
  );
};