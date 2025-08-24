import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Events from './components/Events';
import Timeline from './components/Timeline';
import Writings from './components/Writings';
import Khassaides from './components/Khassaides';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen">
      <Header />
      <main>
        <Hero />
        <Events />
        <Timeline />
        <Writings />
        <Khassaides />
      </main>
      <Footer />
    </div>
  );
}

export default App;