import React from 'react';
import Section from '../ui/Section';

export default function FeaturedPosts() {
  return (
    <Section>
      <div className="p-2 pl-4 border-b border-zinc-800">
        <h2 className="text-2xl font-bold text-white font-sans">Building Nodeline AI</h2>
      </div>
      <div className="p-8">
        <div className="w-full flex flex-col gap-8">
            <iframe 
                className="w-full aspect-video rounded-lg border border-zinc-800 bg-zinc-900" 
                src="https://www.youtube.com/embed/tw8Rg-q09T8?rel=0" 
                title="YouTube video player" 
                frameBorder="0" 
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" 
                referrerPolicy="strict-origin-when-cross-origin" 
                allowFullScreen
            ></iframe>
            <iframe 
                className="w-full aspect-video rounded-lg border border-zinc-800 bg-zinc-900" 
                src="https://www.youtube.com/embed/eD1ZFKK25kE?rel=0" 
                title="YouTube video player" 
                frameBorder="0" 
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" 
                referrerPolicy="strict-origin-when-cross-origin" 
                allowFullScreen
            ></iframe>
        </div>
      </div>
    </Section>
  );
}
