import React from 'react';
import { Terminal, Globe, Link as LinkIcon, Github, Moon } from 'lucide-react';
import Section from '../ui/Section';

const projects = [
  {
    name: 'React Wheel Picker',
    date: '05.2025 — ∞',
    icon: Terminal,
    initials: 'R',
    url: '#'
  },
  {
    name: 'chanhdai.com',
    date: '01.2025 — ∞',
    icon: Terminal,
    initials: 'CD',
    url: '#'
  },
  {
    name: 'quaric.com',
    date: '03.2024 — ∞',
    icon: Globe,
    initials: 'Q',
    url: '#'
  },
  {
    name: 'ZaDark',
    date: '01.2022 — ∞',
    icon: Moon,
    initials: 'Z',
    url: '#'
  }
];

export default function Projects() {
  return (
    <Section>
      <div className="p-0">
        <div className="p-2 pl-4 border-b border-zinc-800">
          <h2 className="text-2xl font-bold text-white mb-0 font-sans">Projects <span className="text-zinc-600 text-sm font-normal">(12)</span></h2>
        </div>
        <div className="grid grid-cols-1">
          {projects.map((project, index) => (
            <a key={index} href={project.url} className="flex items-center justify-between p-4 border-b border-zinc-800 last:border-b-0 hover:bg-zinc-900/30 transition-colors group">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 bg-zinc-900 rounded flex items-center justify-center border border-zinc-800 text-zinc-400 font-bold text-sm">
                  {project.initials}
                </div>
                <div>
                  <div className="text-white font-medium font-sans text-sm">{project.name}</div>
                  <div className="text-xs text-zinc-500">{project.date}</div>
                </div>
              </div>
              <div className="flex gap-3 text-zinc-600">
                <LinkIcon size={14} className="group-hover:text-zinc-400 transition-colors" />
                <div className="flex flex-col gap-0.5 opacity-0 group-hover:opacity-100 transition-opacity">
                    <div className="w-1 h-1 bg-zinc-700 rounded-full"></div>
                    <div className="w-1 h-1 bg-zinc-700 rounded-full"></div>
                </div>
              </div>
            </a>
          ))}
        </div>
      </div>
    </Section>
  );
}