import React from 'react';

const Navbar = () => {
  return (
    <nav className="absolute top-0 left-0 w-full z-20 flex justify-between items-center px-8 py-6">
      {/* Logo Section */}
      <div className="flex items-center gap-2 text-white font-serif text-xl sm:text-2xl font-bold tracking-wide">
        <span className="text-3xl">✝</span> {/* Placeholder Icon */}
        <h1>Resurrection Baptist Church</h1>
      </div>

      {/* Navigation Links */}
      <div className="hidden md:flex bg-brand-beige px-8 py-3 rounded-full shadow-lg">
        <ul className="flex gap-8 text-brand-dark font-serif text-lg font-medium">
          {['Home', 'About', 'Ministries', 'Sermons', 'Choir'].map((item) => (
            <li key={item}>
              <a href={`#${item.toLowerCase()}`} className="hover:text-brand-red transition-colors duration-200">
                {item}
              </a>
            </li>
          ))}
        </ul>
      </div>
      
      {/* Mobile Menu Placeholder */}
      <div className="md:hidden">
         {/* Hamburger or similar would go here */}
      </div>
    </nav>
  );
};

export default Navbar;
