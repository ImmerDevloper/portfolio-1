import React from 'react';
import { Code, PenTool, Briefcase, GraduationCap, ChevronRight, ChevronsLeftRight } from 'lucide-react';
import Section from '../ui/Section';

const experiences = [
  {
    company: 'Simplamo Enterprise JSC',
    icon: 'S', // Placeholder
    color: 'text-orange-500',
    roles: [
      { title: 'Senior Frontend Developer', date: '10.2022 — ∞', type: 'code' },
      { title: 'UI Design Lead', date: '10.2022 — ∞', type: 'design' },
    ]
  },
  {
    company: 'Quaric Co., Ltd.',
    icon: 'Q', // Placeholder
    color: 'text-blue-400',
    roles: [
      { title: 'Design Engineer', date: '03.2024 — ∞', type: 'code' },
      { title: 'Founder & Director', date: '03.2024 — ∞', type: 'founder' },
    ]
  },
  {
    company: 'Tung Tung JSC',
    icon: 'T', // Placeholder
    color: 'text-blue-500',
    roles: [
      { title: 'Web Developer', date: '2020 — 2022', type: 'code' },
      { title: 'Mobile Developer', date: '2019 — 2020', type: 'code' },
      { title: 'UI/UX Designer', date: '2018 — 2019', type: 'design' },
    ]
  },
  {
    company: 'Freelance',
    icon: 'F', // Placeholder
    color: 'text-zinc-400',
    roles: [
      { title: 'Full-stack Developer', date: '2018 — 2020', type: 'code' },
      { title: 'Graphic & UI/UX Designer', date: '2018 — 2019', type: 'design' },
    ]
  },
  {
    company: 'Education',
    icon: 'E', // Placeholder
    color: 'text-zinc-400',
    roles: [
      { title: 'University of Science — VNUHCM', date: '08.2018 — 2026', type: 'edu' },
      { title: 'Ly Tu Trong High School for the Gifted', date: '08.2015 — 06.2018', type: 'edu' },
      { title: 'Thuan Hung Secondary School', date: '08.2011 — 06.2015', type: 'edu' },
    ]
  }
];

export default function Experience() {
  return (
    <Section>
      <div className="p-2 pl-4 border-b border-zinc-800">
        <h2 className="text-2xl font-bold text-white font-sans">Experience</h2>
      </div>
      <div className="p-8">
        <div className="space-y-8">
          {experiences.map((exp, index) => (
            <div key={index} className="relative">
              {/* Company Header */}
              <div className="flex items-center gap-3 mb-4">
                 <div className={`w-5 h-5 rounded-full flex items-center justify-center bg-zinc-900 border border-zinc-800 ${exp.color}`}>
                    <span className="text-xs font-bold">{exp.icon}</span>
                 </div>
                 <h3 className="text-white font-bold font-sans text-sm flex items-center gap-2">
                    {exp.company}
                    <span className="w-1.5 h-1.5 rounded-full bg-blue-500"></span>
                 </h3>
              </div>

              {/* Roles */}
              <div className="space-y-3 pl-2">
                {exp.roles.map((role, rIndex) => (
                  <div key={rIndex} className="flex items-center justify-between group">
                    <div className="flex items-center gap-3">
                        <div className="w-6 h-6 flex items-center justify-center text-zinc-600 bg-zinc-900/50 rounded border border-zinc-800/50">
                            {role.type === 'code' && <ChevronsLeftRight size={12} />}
                            {role.type === 'design' && <PenTool size={12} />}
                            {role.type === 'founder' && <Briefcase size={12} />}
                            {role.type === 'edu' && <GraduationCap size={12} />}
                        </div>
                        <span className="text-zinc-300 text-sm font-medium">{role.title}</span>
                    </div>
                    <div className="flex items-center gap-4">
                        <span className="text-zinc-600 text-xs font-mono">{role.date}</span>
                        <div className="flex flex-col gap-0.5 opacity-0 group-hover:opacity-100 transition-opacity">
                            <div className="w-1 h-1 bg-zinc-700 rounded-full"></div>
                            <div className="w-1 h-1 bg-zinc-700 rounded-full"></div>
                        </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
}
