import React from 'react';
import { Twitter, Github, Linkedin, Youtube, Paperclip, Star, ArrowUpRight, Code, MessageCircle } from 'lucide-react';
import Section from '../ui/Section';

const socials = [
  {
    name: 'Nodeline AI',
    handle: 'My lil venture!',
    icon: Star,
    url: 'https://nodelineai.com',
  },
  {
    name: 'X (Twitter)',
    handle: '@visharadup',
    icon: Twitter,
    url: 'https://twitter.com/visharadup',
  },
  {
    name: 'ORCID',
    handle: '0009-0002-3292-5238',
    icon: Paperclip,
    url: 'https://orcid.org/0009-0002-3292-5238',
  },
  {
    name: 'LinkedIn',
    handle: 'VERY Outdated!',
    icon: Linkedin,
    url: 'https://linkedin.com/in/visharad-upadhyay',
  },
];

export default function Socials() {
  return (
    <Section>
      <div className="grid grid-cols-1 md:grid-cols-2">
        {socials.map((item, index) => (
          <a
            key={index}
            href={item.url}
            target="_blank"
            rel="noopener noreferrer"
            className={`
              flex items-center justify-between p-4 
              border-b border-zinc-800 
              hover:bg-zinc-900/30 transition-colors group
              ${index % 2 === 0 ? 'md:border-r' : ''}
            `}
          >
            <div className="flex items-center gap-4">
              <div className="p-2 bg-zinc-900 rounded-lg border border-zinc-800 group-hover:border-zinc-700 transition-colors text-zinc-400 group-hover:text-white">
                <item.icon size={20} />
              </div>
              <div>
                <div className="font-bold text-zinc-200 text-sm">{item.name}</div>
                <div className="text-xs text-zinc-500">{item.handle}</div>
              </div>
            </div>
            <ArrowUpRight size={16} className="text-zinc-600 group-hover:text-zinc-400" />
          </a>
        ))}
      </div>
    </Section>
  );
}
