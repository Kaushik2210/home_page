import React from 'react';
import img1 from '../assets/ministry-1.png';
import img2 from '../assets/ministry-2.png';
import img3 from '../assets/ministry-3.png';

const Ministries = () => {
  const people = [
    { name: 'EMILY JOHNSON', role: 'Youth Ministry Leader, Resurrection Baptist Church', img: img1 },
    { name: 'MICHAEL SMITH', role: 'Outreach Coordinator, Resurrection Baptist Church', img: img2 },
    { name: 'SARAH BROWN', role: 'Education Program Director, Resurrection Baptist Church', img: img3 },
  ];

  return (
    <div id="ministries" className="bg-[#C8644C] py-20 px-8">
      <h2 className="text-[#F5E6D3] text-6xl md:text-8xl font-serif text-center mb-16 uppercase tracking-widest drop-shadow-md">
        Ministries
      </h2>

      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-12">
        {people.map((person, index) => (
          <div key={index} className="border border-[#F5E6D3] rounded-[2rem] p-6 flex flex-col items-center text-center h-full hover:bg-white/5 transition-colors">
            <h3 className="text-[#F5E6D3] text-2xl font-sans mb-6 uppercase tracking-wider">{person.name}</h3>
            
            <div className="w-full aspect-square mb-6 overflow-hidden rounded-[2rem]">
              <img src={person.img} alt={person.name} className="w-full h-full object-cover" />
            </div>

            <p className="text-[#F5E6D3] font-serif text-lg leading-relaxed">
              {person.role}
            </p>
          </div>
        ))}
      </div>

      <div className="text-right mt-12 max-w-7xl mx-auto">
        <button className="bg-[#F5E6D3] text-[#C8644C] px-8 py-2 rounded-lg font-bold text-xl shadow-lg hover:scale-105 transition-transform">
          For More-&gt;
        </button>
      </div>
    </div>
  );
};

export default Ministries;
