import React from 'react';

export default function Separator() {
  return (
    <div className="w-full flex justify-center bg-black border-y border-zinc-800 bg-[repeating-linear-gradient(45deg,var(--pattern-color)_0,var(--pattern-color)_1px,transparent_0,transparent_50%)] bg-[length:10px_10px]" style={{ '--pattern-color': 'rgba(255, 255, 255, 0.05)' } as React.CSSProperties}>
       <div className="w-full max-w-3xl border-x border-zinc-800 h-6">
       </div>
    </div>
  );
}
