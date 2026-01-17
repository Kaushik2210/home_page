import React from 'react';
import heroBg from '../assets/hero-bg.png';

const Hero = () => {
  return (
    <div id="home" className="relative h-screen w-full text-left">
      {/* Background Image */}
      <div 
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${heroBg})` }}
      >
        <div className="absolute inset-0 bg-black/20"></div> {/* Slight overlay */}
      </div>

      {/* Content */}
      <div className="relative z-10 h-full flex flex-col justify-center px-8 md:px-16 pt-20">
        <h1 className="text-white text-5xl md:text-6xl lg:text-7xl font-serif mb-12 max-w-4xl leading-tight drop-shadow-lg">
          Resurrection Baptist <br/> Church: Welcome
        </h1>
        
        <div>
          <button className="bg-[#E8D4C1] text-[#3E2F26] px-12 py-3 rounded-full text-xl md:text-2xl font-serif tracking-wide hover:bg-[#F5E6D3] transition-all transform hover:scale-105 shadow-xl uppercase">
            Join Us
          </button>
        </div>
      </div>
    </div>
  );
};

export default Hero;
