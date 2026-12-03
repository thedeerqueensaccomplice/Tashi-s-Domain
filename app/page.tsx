// @ts-nocheck
'use client';

import { useState } from 'react';
import { Silkscreen } from 'next/font/google';
import MicroSlats from './MicroSlats';

const silkscreen = Silkscreen({
  subsets: ['latin'],
  weight: ['400'],
});

export default function Home() {
  // Array of 6 memory/birthday cards with unique messages
  const cards = [
    {
      id: 1,
      title: 'Love from Nubilis',
      message: 'Happy Birthday My Love, I LOVE YOU NOW AND FOREVERRR >:3!',
    },
    {
      id: 2,
      title: 'Wishes from Jay',
      message: 'Dear Tashi, Thank you for being a good friend and being like a brother to me. I hope you have a great birthday! Your sister, Jay',
      image: '/eclipsa-fanart-byjay.png',
    },
    {
      id: 3,
      title: 'Clover\'s Congrats',
      message: 'I\'m gonna bring everyone(including you) to Vietnam, so i can feed big "diamond in the ruck" worth of foods.',
    },
    {
      id: 4,
      title: 'Simpy',
      message: 'Skibidi',
      image: '/simpy.png',
    },
    {
      id: 5,
      title: 'Eunha\'s Message',
      message: '',
    },
    {
      id: 6,
      title: 'Ashley\'s Note',
      message: 'Help me, Obi-Wan Kenobi. You\'re my only hope.',
    },
  ];

  // State to track which card is clicked (defaults to the first card)
  const [activeCard, setActiveCard] = useState(cards[0]);

  return (
    <main className="relative w-full">
      {/* SECTION 1: Main Hero with MicroSlats */}
      <section className="relative min-h-screen w-full flex items-center justify-center overflow-hidden">
        <div style={{ position: 'fixed', inset: 0, zIndex: -1 }}>
          <MicroSlats
            preset="swell"
            color="#A855F7"
            glintColor="#ff7873"
            backgroundColor="#120f17"
            slatWidth={10}
            slatHeight={11}
            gap={3}
            roundness={0.95}
            interactive
            cursorStrength={1.7}
            cursorSize={40}
            swirl={0}
            trail={1.4}
            lean={0.1}
            intro
            speed={1.15}
            scale={1.7}
            chop={1.5}
            stretch={0.25}
            contrast={1.9}
            fog={0.75}
          />
        </div>

        <div className="relative z-10 text-center px-6 max-w-4xl">
          <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight text-white drop-shadow-2xl">
            Welcome to{' '}
            <span className="bg-gradient-to-r from-purple-400 via-pink-400 to-red-400 bg-clip-text text-transparent">
              Tashi's Domain
            </span>
          </h1>
          <p className="mt-4 text-lg md:text-xl text-gray-300 font-medium tracking-wide drop-shadow-md">
            Made by the people who love you! (it was only me- Nubilis)
          </p>
        </div>
      </section>

      {/* SECTION 2: Scrolling Black Background with Birthday Greeting & Interactive Cards */}
      <section className="relative min-h-screen w-full bg-black flex flex-col items-center justify-between py-20 px-6 z-20">
        
        {/* Birthday Greeting (Positioned higher up) */}
        <div className="text-center mt-6">
          <h2 className={`${silkscreen.className} text-4xl md:text-6xl text-white tracking-wider drop-shadow-lg`}>
            Happy Birthday Tashi!
          </h2>
          <p className="text-gray-400 mt-2 text-sm md:text-base">Click a card below to reveal a birthday message! :D</p>
        </div>

        {/* 6 Interactive Squares Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-6 max-w-4xl w-full my-10">
          {cards.map((card) => (
            <div
              key={card.id}
              onClick={() => setActiveCard(card)}
              className={`cursor-pointer rounded-2xl p-6 flex items-center justify-center text-center transition-all duration-300 transform hover:scale-105 border ${
                activeCard.id === card.id
                  ? 'bg-gradient-to-r from-[#e22f80]/40 to-[#FFCA95]/40 border-[#FFCA95] shadow-lg shadow-purple-900/50'
                  : 'bg-neutral-900/80 border-neutral-800 hover:border-purple-500 hover:bg-neutral-800'
              }`}
            >
              <span className="text-white font-semibold text-lg md:text-xl tracking-wide">
                {card.title}
              </span>
            </div>
          ))}
        </div>

        {/* Lower Half Display Area for Messages */}
        <div className="max-w-2xl w-full bg-neutral-900/90 border border-neutral-800 rounded-2xl p-8 text-center shadow-xl transition-all duration-500 mb-6">
          <h3 className="text-[#FFCA95] font-bold text-xl mb-2">{activeCard.title}</h3>
          <p className="text-gray-200 text-base md:text-lg leading-relaxed">
            "{activeCard.message}"
          </p>
        </div>
{/* Render image ONLY if the active card has an image property */}
          {activeCard.image && (
            <img 
              src={activeCard.image} 
              alt="Simpy" 
              className="w-28 h-28 md:w-36 md:h-36 object-contain rounded-xl border border-neutral-700 bg-neutral-950 p-2 shrink-0 animate-fadeIn" 
            />
          )}
      </section>
    </main>
  );
}
