"use client";
import React from 'react';
import { GitHubCalendar } from 'react-github-calendar';
import Section from '../ui/Section';

// Define the single highest color here
const HIGHEST_COLOR = '#1bdd17ff'; // Zinc 500

const generateTheme = (maxColor: string) => {
  const hex2rgb = (hex: string) => {
    const r = parseInt(hex.slice(1, 3), 16);
    const g = parseInt(hex.slice(3, 5), 16);
    const b = parseInt(hex.slice(5, 7), 16);
    return [r, g, b];
  };
  
  const [r2, g2, b2] = hex2rgb(maxColor);
  const [r1, g1, b1] = [24, 24, 27]; // #18181b (Zinc 900) - Empty state color

  const colors = [];
  for (let i = 0; i < 5; i++) {
    const ratio = i / 4;
    const r = Math.round(r1 + (r2 - r1) * ratio);
    const g = Math.round(g1 + (g2 - g1) * ratio);
    const b = Math.round(b1 + (b2 - b1) * ratio);
    colors.push(`#${((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1)}`);
  }
  
  return { dark: colors };
};

export default function GithubStats() {
  return (
    <Section>
      <div className="p-2 pl-4 border-b border-zinc-800">
        <h2 className="text-2xl font-bold text-white font-sans">Activity</h2>
      </div>
      <div className="p-4 flex justify-center">
        <div className="w-full flex justify-center [&_svg]:w-full [&_svg]:h-auto">
            <GitHubCalendar 
            username="grubersjoe" 
            colorScheme="dark"
            blockSize={12}
            blockMargin={3}
            fontSize={12}
            style={{
                color: '#a1a1aa',
                width: '100%',
                height: 'auto'
            }}
            theme={generateTheme(HIGHEST_COLOR)}
            />
        </div>
      </div>
    </Section>
  );
}
