import React from 'react';
import Section from '../ui/Section';

export default function Header() {
  return (
    <Section>
      <div className="p-4 flex justify-between items-center">
        <div className="flex gap-4 text-sm font-medium font-sans">
          <span className="text-white">Portfolio</span>
        </div>
        <div className="flex gap-2 text-xs font-mono">
          <span className="px-2 py-1 bg-zinc-900 rounded border border-zinc-800">CMD+K</span>
        </div>
      </div>
    </Section>
  );
}
