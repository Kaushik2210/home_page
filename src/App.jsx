import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Schedule from './components/Schedule';
import Ministries from './components/Ministries';
import Sermons from './components/Sermons';
import Footer from './components/Footer';

function App() {
  return (
    <div className="w-full min-h-screen bg-brand-beige overflow-x-hidden">
      <Navbar />
      <Hero />
      <Schedule />
      <Ministries />
      <Sermons />
      <Footer />
    </div>
  );
}

export default App;
