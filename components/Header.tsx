import React from 'react';
import { Leaf } from 'lucide-react';

export const Header: React.FC = () => {
  return (
    <header className="py-8 px-4 text-center">
      <div className="inline-flex items-center justify-center p-3 mb-4 rounded-full bg-sage-100 text-sage-600">
        <Leaf size={24} />
      </div>
      <h1 className="text-4xl md:text-5xl font-serif text-sage-900 mb-3 tracking-tight">
        NutriVision AI
      </h1>
      <p className="text-sage-600 max-w-xl mx-auto text-lg font-light">
        Visualize your perfect healthy meal with soft lighting and aesthetic composition.
      </p>
    </header>
  );
};