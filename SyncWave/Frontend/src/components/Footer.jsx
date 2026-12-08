import React from 'react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="w-full border-t border-white/[0.08] bg-[#09090B] text-zinc-400">
      <div className="mx-auto max-w-6xl px-4 pt-12 pb-8 sm:px-6 lg:px-8">
        
        {/* Top Grid: Brand + 3 Navigation Columns */}
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12 md:gap-8">
          
          {/* Brand & Live Status (5 cols) */}
          <div className="md:col-span-5">
            <a href="/" className="inline-flex items-center gap-2.5 focus:outline-none">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-tr from-indigo-600 to-violet-500 shadow-md shadow-indigo-500/20 ring-1 ring-white/15">
                <svg
                  className="h-4 w-4 text-white"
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
              <span className="text-base font-semibold tracking-tight text-zinc-100">
                Sync<span className="text-indigo-400">Wave</span>
              </span>
            </a>

            <p className="mt-3 max-w-xs text-sm leading-relaxed text-zinc-400">
              Ultra-low latency peer-to-peer video conferencing engineered for instant, zero-bloat collaboration.
            </p>

            {/* Live Signaling Status Badge */}
            <div className="mt-5 inline-flex items-center gap-2 rounded-full border border-white/[0.07] bg-zinc-900/70 px-3 py-1">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500"></span>
              </span>
              <span className="text-xs font-medium text-zinc-300">
                Signaling Server Operational
              </span>
            </div>
          </div>

          {/* Column 1: Product (2 cols) */}
          <div className="md:col-span-2">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-zinc-200">
              Product
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <a href="#new-meeting" className="transition-colors hover:text-zinc-100">
                  Instant Room
                </a>
              </li>
              <li>
                <a href="#features" className="transition-colors hover:text-zinc-100">
                  Screen Share
                </a>
              </li>
              <li>
                <a href="#features" className="transition-colors hover:text-zinc-100">
                  In-Call Chat
                </a>
              </li>
              <li>
                <a href="#security" className="transition-colors hover:text-zinc-100">
                  DTLS-SRTP Security
                </a>
              </li>
            </ul>
          </div>

          {/* Column 2: Architecture (3 cols) */}
          <div className="md:col-span-3">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-zinc-200">
              Architecture
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li className="flex items-center gap-2">
                <span className="h-1 w-1 rounded-full bg-indigo-400"></span>
                <span>WebRTC Mesh (3-Peer Cap)</span>
              </li>
              <li className="flex items-center gap-2">
                <span className="h-1 w-1 rounded-full bg-indigo-400"></span>
                <span>Socket.io Signaling</span>
              </li>
              <li className="flex items-center gap-2">
                <span className="h-1 w-1 rounded-full bg-indigo-400"></span>
                <span>Zero Server Media Relay</span>
              </li>
              <li className="flex items-center gap-2">
                <span className="h-1 w-1 rounded-full bg-indigo-400"></span>
                <span>Adaptive Bitrate Stream</span>
              </li>
            </ul>
          </div>

          {/* Column 3: Developer / Links (2 cols) */}
          <div className="md:col-span-2">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-zinc-200">
              Source
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <a
                  href="https://github.com"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 transition-colors hover:text-zinc-100"
                >
                  <span>GitHub Repo</span>
                  <svg className="h-3.5 w-3.5 text-zinc-500" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M7 17L17 7M17 7H7M17 7V17" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </a>
              </li>
              <li>
                <a
                  href="#architecture-docs"
                  className="transition-colors hover:text-zinc-100"
                >
                  System Design
                </a>
              </li>
              <li>
                <a
                  href="https://linkedin.com"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 transition-colors hover:text-zinc-100"
                >
                  <span>LinkedIn</span>
                  <svg className="h-3.5 w-3.5 text-zinc-500" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M7 17L17 7M17 7H7M17 7V17" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </a>
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom Copyright & Metadata Bar */}
        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-white/[0.06] pt-6 text-xs text-zinc-500 sm:flex-row">
          <p>© {currentYear} SyncWave. Built for real-time P2P collaboration.</p>
          
          <div className="flex items-center gap-4 font-mono text-[11px]">
            <span className="rounded border border-white/[0.08] bg-zinc-900 px-2 py-0.5 text-zinc-400">
              v1.0.0
            </span>
            <span>End-to-End Encrypted</span>
          </div>
        </div>

      </div>
    </footer>
  );
}