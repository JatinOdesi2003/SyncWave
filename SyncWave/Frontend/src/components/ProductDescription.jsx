import React from 'react';

export default function ProductDescription() {
  const items = [
    {
      title: 'Direct Peer-to-Peer Media',
      badge: 'WebRTC Mesh',
      description:
        'Audio and video packets travel directly between browsers without passing through central media relay servers, reducing round-trip latency.',
    },
    {
      title: 'Instant Browser Rooms',
      badge: 'Zero Sign-Up',
      description:
        'Create or join a session using a short room code right in the browser with no account setup or desktop downloads required.',
    },
    {
      title: '3-User Mesh Architecture',
      badge: 'Max 3 Users',
      description:
        'Designed for small real-time sessions up to 3 connected peers so direct browser-to-browser connections stay smooth and predictable.',
    },
    {
      title: 'Core Call Controls',
      badge: 'Audio • Video • Share',
      description:
        'Toggle microphone and camera states, share your screen, and stay aligned in real time with a clean dark-mode interface.',
    },
  ];

  return (
    <section id="description" className="border-t border-white/[0.06] py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="font-mono text-xs font-medium uppercase tracking-wider text-indigo-400">
            Product Overview
          </p>
          <h2 className="mt-2 text-2xl font-bold tracking-tight text-zinc-100 sm:text-3xl">
            Focused peer-to-peer video calls without the bloat.
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-zinc-400 sm:text-base">
            SyncWave pairs a lightweight signaling flow with direct WebRTC peer connections for up to three participants in a room.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2">
          {items.map((item) => (
            <div
              key={item.title}
              className="rounded-2xl border border-white/[0.08] bg-zinc-900/50 p-6 transition-colors hover:border-white/[0.15]"
            >
              <div className="flex items-center justify-between gap-2">
                <h3 className="text-base font-semibold text-zinc-100">
                  {item.title}
                </h3>
                <span className="rounded-full border border-white/[0.08] bg-zinc-950 px-2.5 py-0.5 font-mono text-[11px] text-indigo-300">
                  {item.badge}
                </span>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-zinc-400">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}