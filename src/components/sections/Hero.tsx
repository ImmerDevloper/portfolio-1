"use client";

import React, { useState, useEffect } from 'react';
import Section from '../ui/Section';

const greetings = [
  "नमस्ते",
  "Hello!",
  "Bonjour!",
  "Hola!",
  "Ciao!",
  "Olá!",
];

export default function Hero() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % greetings.length);
    }, 2500);
    return () => clearInterval(interval);
  }, []);

  return (
    <Section>
      <div className="h-64 flex items-center justify-center bg-[radial-gradient(#222_1px,transparent_1px)] [background-size:16px_16px]">
        <div className="relative h-[1.2em] w-64 overflow-hidden text-6xl font-bold text-white font-sans flex justify-center">
          {greetings.map((greeting, i) => {
            const isActive = i === index;
            const isPrev = i === (index - 1 + greetings.length) % greetings.length;
            
            let className = "absolute w-full text-center flex items-center justify-center";
            
            if (isActive) {
              className += " opacity-100 translate-y-0 transition-all duration-500 ease-in-out";
            } else if (isPrev) {
              className += " opacity-0 -translate-y-full transition-all duration-500 ease-in-out";
            } else {
              className += " opacity-0 translate-y-full transition-none";
            }

            return (
              <div key={greeting} className={className}>
                {greeting}
              </div>
            );
          })}
        </div>
      </div>
    </Section>
  );
}
