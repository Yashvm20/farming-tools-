import React from 'react';
import { ArrowRight } from 'lucide-react';

const Hero = ({ setActivePage }) => (
  <div className="relative h-[600px] flex items-center justify-center">
    <div 
      className="absolute inset-0 z-0"
      style={{
        backgroundImage: 'url("https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&q=80&w=2021")',
        backgroundPosition: 'center',
        backgroundSize: 'cover',
        filter: 'brightness(0.6)'
      }}
    />
    <div className="relative z-10 text-center text-white px-4">
      <h1 className="text-4xl md:text-6xl font-bold mb-6">Explore the World</h1>
      <button 
        onClick={() => setActivePage('tours')}
        className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-8 rounded-full flex items-center mx-auto"
      >
        Start Your Journey <ArrowRight className="ml-2 h-5 w-5" />
      </button>
    </div>
  </div>
);

export default Hero;