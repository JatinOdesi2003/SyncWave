import React from 'react';

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-white/[0.08] bg-[#09090B]/80 backdrop-blur-md">
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
        
        {/* Left: App Brand & Logo */}
        <a 
          href="/" 
          className="group flex items-center gap-2.5 focus:outline-none"
        >
          {/* Minimalist Waveform Icon */}
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-tr from-indigo-600 to-violet-500 shadow-lg shadow-indigo-500/20 ring-1 ring-white/15 transition-transform duration-200 group-hover:scale-105">
            <svg
              className="h-5 w-5 text-white"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M2 12h2" />
              <path d="M6 8v8" />
              <path d="M10 4v16" />
              <path d="M14 7v10" />
              <path d="M18 10v4" />
              <path d="M22 12h0" />
            </svg>
          </div>

          <span className="text-lg font-semibold tracking-tight text-zinc-100">
            Sync<span className="text-indigo-400">Wave</span>
          </span>
        </a>

        {/* Right: Architecture Status / Scope Pill */}
        <div 
          title="WebRTC Mesh Topology — Direct Peer-to-Peer Encrypted Media"
          className="flex items-center gap-2 rounded-full border border-white/[0.08] bg-zinc-900/90 px-3.5 py-1.5 shadow-inner"
        >
          {/* Live Emerald Pulse Dot */}
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75"></span>
            <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500"></span>
          </span>

          <span className="font-mono text-xs font-medium tracking-wide text-zinc-300">
            P2P <span className="mx-1 text-zinc-600">•</span> Max 3 Users
          </span>
        </div>

      </nav>
    </header>
  );
}