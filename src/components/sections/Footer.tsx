import React from 'react';
import Section from '../ui/Section';

export default function Footer() {
  return (
    <Section>
      <div className="p-12 text-center">
        <div className="text-4xl font-bold text-white mb-1 tracking-tighter font-sans">Thanks!</div>
        <div className="text-2xl font-light text-zinc-500 mb-4 font-sans">Visharad Upadhyay</div>
        <p className="text-sm text-zinc-400">
          My Email: immerdevloper@gmail.com (Yup! there's a missing e).
          <br/>
          Discord: ime_dev
          <br/>
        </p>
      </div>
    </Section>
  );
}
