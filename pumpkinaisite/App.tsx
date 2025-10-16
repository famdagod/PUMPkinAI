import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Oracle from './components/Oracle';
import QnA from './components/QnA';
import Contract from './components/Gallery';
import Footer from './components/Footer';
import { GhostIcon } from './components/icons';
import PumpkinCursorTrail from './components/PumpkinCursorTrail';

const FlyingGhosts: React.FC = () => (
    <div className="fixed inset-0 pointer-events-none z-50 overflow-hidden" aria-hidden="true">
        <GhostIcon
            className="absolute w-12 h-12 text-purple-400/10"
            style={{ animation: 'fly-tl-br 20s linear 2s infinite' }}
        />
        <GhostIcon
            className="absolute w-16 h-16 text-orange-400/10"
            style={{ animation: 'fly-tr-bl 18s linear 8s infinite' }}
        />
        <GhostIcon
            className="absolute w-10 h-10 text-white/5"
            style={{ animation: 'fly-tl-br 25s linear 15s infinite' }}
        />
    </div>
);


function App() {
  return (
    <div className="bg-[#1a0626] bg-gradient-to-b from-[#1a0626] to-[#3b1060] text-white min-h-screen font-montserrat overflow-x-hidden">
      <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg%20width%3D%2240%22%20height%3D%2240%22%20viewBox%3D%220%200%2040%2040%22%20xmlns%3D%22http%3A//www.w3.org/2000/svg%22%3E%3Cg%20fill%3D%22%239C92AC%22%20fill-opacity%3D%220.05%22%20fill-rule%3D%22evenodd%22%3E%3Cpath%20d%3D%22M0%2040L40%200H20L0%2020M40%2040V20L20%2040%22/%3E%3C/g%3E%3C/svg%3E')]"></div>
      <FlyingGhosts />
      <PumpkinCursorTrail />
      <div className="relative z-10">
        <Header />
        <main>
          <Hero />
          <Oracle />
          <QnA />
          <Contract />
        </main>
        <Footer />
      </div>
    </div>
  );
}

export default App;