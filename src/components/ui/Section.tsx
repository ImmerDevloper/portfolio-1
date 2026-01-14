import React from 'react';

export default function Section({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <section className="w-full flex justify-center bg-black">
      <div className={`w-full max-w-3xl border-x border-zinc-800 ${className}`}>
        {children}
      </div>
    </section>
  );
}
