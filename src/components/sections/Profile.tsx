import React from 'react';
import { Terminal, MapPin, Globe, Mail, Volume2, BadgeCheck } from 'lucide-react';
import Section from '../ui/Section';

export default function Profile() {
  return (
    <Section>
      <div className="flex flex-col md:flex-row border-b border-zinc-800">
        {/* Avatar Column */}
        <div className="w-full md:w-40 border-r border-zinc-800 flex shrink-0 relative">
            <div className="relative w-full aspect-square p-[0.2rem]">
                <div className="w-full h-full rounded-full relative z-10 border border-zinc-700 p-[0.2rem]">
                  <div className="w-full h-full rounded-full overflow-hidden bg-zinc-800">
                    <img 
                      src="/pfp.jpg" 
                      alt="Profile" 
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>
                {/* Flag */}
                <div className="absolute top-0 left-0 z-20">
                    <img
                        src="https://upload.wikimedia.org/wikipedia/en/4/41/Flag_of_India.svg"
                        alt="Flag of India"
                        className="w-14 h-9 rounded shadow-sm object-cover"
                    />
                </div>
            </div>
        </div>

        {/* Info Column */}
        <div className="flex-1 flex flex-col">
            {/* Top Row - Empty Spacer */}
            <div className="flex-1 border-b border-zinc-800 min-h-[2rem]"></div>

            {/* Bottom Row - Name & Title */}
            <div className="p-3 flex flex-col justify-end">
                <div className="flex items-center gap-2 mb-1">
                    <h1 className="text-2xl text-zinc-50 font-medium font-sans">Visharad Upadhyay</h1>
                    <BadgeCheck className="text-blue-500" size={20} fill="currentColor" stroke="black" />
                    <Volume2 className="text-zinc-500 cursor-pointer hover:text-zinc-300 transition-colors" size={18} />
                </div>
                <p className="text-blue-400 font-mono text-sm">Building NodelineAI</p>
            </div>
        </div>
      </div>
      <div className="p-4 bg-zinc-900/20">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-y-2 gap-x-8 text-sm">
          <div className="flex items-center gap-3 text-zinc-400">
            <div className="w-6 h-6 rounded bg-zinc-900 border border-zinc-800 flex items-center justify-center shrink-0">
                <Terminal size={12} />
            </div>
            <span>Full Stack Dev & Indie Hacker</span>
          </div>
          <div className="flex items-center gap-3 text-zinc-400">
            <div className="w-6 h-6 rounded bg-zinc-900 border border-zinc-800 flex items-center justify-center shrink-0">
                <MapPin size={12} />
            </div>
            <span>Lucknow, India</span>
          </div>
          <div className="flex items-center gap-3 text-zinc-400">
            <div className="w-6 h-6 rounded bg-zinc-900 border border-zinc-800 flex items-center justify-center shrink-0">
                <Globe size={12} />
            </div>
            <span>visharadupadhyay.vercel.app</span>
          </div>
          <div className="flex items-center gap-3 text-zinc-400">
            <div className="w-6 h-6 rounded bg-zinc-900 border border-zinc-800 flex items-center justify-center shrink-0">
                <Mail size={12} />
            </div>
            <span>immerdevloper@gmail.com</span>
          </div>
        </div>
      </div>
    </Section>
  );
}
