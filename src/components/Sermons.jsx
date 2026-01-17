import React from 'react';
import sermonsBg from '../assets/sermons-bg.png';

const Sermons = () => {
  const SermonCard = () => (
    <div className="bg-[#F5F5DC] p-6 rounded-[2rem] shadow-xl w-full max-w-sm mx-auto">
      <h4 className="text-[#3E2F26] text-xl font-serif font-bold mb-1">Who is God ?</h4>
      <p className="text-gray-600 text-sm mb-4">14 min hear • Jan 9, 2026</p>
      <p className="text-gray-700 text-xs leading-relaxed mb-6">
        Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
      </p>
      
      {/* Audio Controls */}
      <div className="flex items-center justify-center gap-6 text-[#3E2F26]">
        <button className="text-2xl hover:text-[#C8644C]">⏮</button>
        <button className="text-4xl hover:text-[#C8644C]">⏸</button>
        <button className="text-2xl hover:text-[#C8644C]">⏭</button>
      </div>
    </div>
  );

  return (
    <div id="sermons" className="relative w-full py-20 overflow-hidden">
        {/* Background */}
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${sermonsBg})` }}
        >
            <div className="absolute inset-0 bg-black/40"></div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-8">
            <h2 className="text-[#F5E6D3] text-6xl md:text-8xl font-serif text-center mb-16 drop-shadow-lg">
                Sermons
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8 max-w-4xl mx-auto mb-20">
                {/* 4 Cards as per image */}
                 <SermonCard />
                 <SermonCard />
                 <SermonCard />
                 <SermonCard />
            </div>

            <div className="text-center mt-12">
                 <h3 className="text-[#F5E6D3] text-3xl md:text-4xl font-sans font-bold uppercase tracking-wide drop-shadow-md">
                     GROW IN FAITH, ENGAGE WITH OUR COMMUNITY!
                 </h3>
            </div>
        </div>
    </div>
  );
};

export default Sermons;
