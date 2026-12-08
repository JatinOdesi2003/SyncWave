import React, { useState } from 'react';
import { useNavigate } from "react-router";
export default function HeroSection({ onCreateRoom, onJoinRoom }) {
  const [roomCode, setRoomCode] = useState('');
  const [error, setError] = useState('');
  const navigate =useNavigate();
  const handleCreate = () => {
    const randomPart = Math.random().toString(36).substring(2, 7);
    const generatedCode = `sw-${randomPart}`;
    
    setError('');
    if (onCreateRoom) {
      onCreateRoom(generatedCode);
    }
    navigate(`/room/${generatedCode}` , {
    state:{ roomCode: generatedCode, isCreator: true },
  });

  };

  const handleJoinSubmit = (e) => {
    e.preventDefault();
    const cleaned = roomCode.trim().toLowerCase();
    if (!cleaned) {
      setError('Please enter a room code first.');
      return;
    }
    setError('');
    if (onJoinRoom) {
      onJoinRoom(cleaned);
    }
  };

  return (
    <section className="relative overflow-hidden py-14 sm:py-20 lg:py-24">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-1/2 -z-10 h-[340px] w-[680px] -translate-x-1/2 rounded-full bg-indigo-600/15 blur-3xl"
      />

      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">

          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full border border-indigo-500/25 bg-indigo-500/10 px-3.5 py-1 text-xs font-medium text-indigo-300">
              <span>WebRTC Mesh</span>
              <span className="text-indigo-500/60">•</span>
              <span>Up to 3 Participants</span>
            </div>

            <h1 className="mt-5 text-4xl font-bold tracking-tight text-zinc-50 sm:text-5xl lg:text-[3.35rem] lg:leading-[1.12]">
              Real-time video rooms built for{' '}
              <span className="bg-gradient-to-r from-indigo-400 via-violet-400 to-sky-400 bg-clip-text text-transparent">
                direct peer speed.
              </span>
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-zinc-400 sm:text-lg">
              Spin up a low-latency video session in one click. Audio and video travel directly between peers using WebRTC mesh routing.
            </p>

            <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center">
              <button
                type="button"
                onClick={handleCreate}
                className="inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-indigo-600 px-5 text-sm font-semibold text-white shadow-lg shadow-indigo-600/25 transition-all hover:bg-indigo-500 active:scale-[0.99] focus:outline-none focus:ring-2 focus:ring-indigo-400/60"
              >
                <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                  <path d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                <span>New Meeting</span>
              </button>

              <form onSubmit={handleJoinSubmit} className="flex flex-1 items-center gap-2 sm:max-w-xs">
                <input
                  type="text"
                  value={roomCode}
                  onChange={(e) => {
                    setRoomCode(e.target.value);
                    if (error) setError('');
                  }}
                  placeholder="Enter room code (e.g. sw-x9k2p)"
                  aria-label="Room code"
                  className="h-12 w-full rounded-xl border border-white/[0.1] bg-zinc-900/90 px-3.5 text-sm text-zinc-100 placeholder-zinc-500 transition-colors focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
                />
                <button
                  type="submit"
                  className="h-12 shrink-0 rounded-xl border border-white/[0.12] bg-zinc-900 px-4 text-sm font-medium text-zinc-200 transition-colors hover:border-white/25 hover:bg-zinc-800 focus:outline-none"
                >
                  Join
                </button>
              </form>
            </div>

            {error && (
              <p className="mt-2.5 text-xs font-medium text-rose-400">{error}</p>
            )}
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-2xl border border-white/[0.09] bg-zinc-900/75 p-4 shadow-2xl shadow-black/60 backdrop-blur-xl">
              <div className="flex items-center justify-between border-b border-white/[0.07] pb-3">
                <div className="flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-zinc-700"></span>
                  <span className="h-2.5 w-2.5 rounded-full bg-zinc-700"></span>
                  <span className="h-2.5 w-2.5 rounded-full bg-zinc-700"></span>
                </div>
                <span className="font-mono text-[11px] text-zinc-400">
                  room: sw-live-mesh
                </span>
                <span className="rounded bg-emerald-500/15 px-2 py-0.5 font-mono text-[10px] font-medium text-emerald-300">
                  P2P READY
                </span>
              </div>

              <div className="mt-4 grid grid-cols-2 gap-3">
                <div className="col-span-2 flex h-36 flex-col justify-between rounded-xl border border-indigo-500/40 bg-zinc-950/90 p-3.5 ring-1 ring-indigo-500/20">
                  <div className="flex items-center justify-between">
                    <span className="rounded-md bg-indigo-500/15 px-2 py-0.5 text-[11px] font-medium text-indigo-300">
                      Speaking • Host
                    </span>
                    <span className="font-mono text-[11px] text-zinc-500">1080p • 30fps</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-indigo-500 to-violet-600 text-sm font-semibold text-white">
                      SW
                    </div>
                    <div>
                      <p className="text-sm font-medium text-zinc-100">You (Local Peer)</p>
                      <p className="text-xs text-zinc-400">Direct ICE candidate connected</p>
                    </div>
                  </div>
                </div>

                <div className="flex h-28 flex-col justify-between rounded-xl border border-white/[0.07] bg-zinc-950/80 p-3">
                  <span className="text-[11px] text-zinc-500">Peer #2</span>
                  <div className="flex items-center gap-2.5">
                    <div className="flex h-8 w-8 items-center justify-center rounded-full bg-zinc-800 text-xs font-semibold text-zinc-200">
                      P2
                    </div>
                    <div className="min-w-0">
                      <p className="truncate text-xs font-medium text-zinc-200">Participant 2</p>
                      <p className="truncate font-mono text-[10px] text-emerald-400">Connected</p>
                    </div>
                  </div>
                </div>

                <div className="flex h-28 flex-col justify-between rounded-xl border border-dashed border-white/[0.12] bg-zinc-950/40 p-3">
                  <span className="text-[11px] text-zinc-500">Slot #3 / 3</span>
                  <div className="flex items-center gap-2.5">
                    <div className="flex h-8 w-8 items-center justify-center rounded-full border border-white/10 bg-zinc-900 text-xs text-zinc-400">
                      +
                    </div>
                    <div className="min-w-0">
                      <p className="truncate text-xs font-medium text-zinc-300">Open Seat</p>
                      <p className="truncate text-[10px] text-zinc-500">Max 3 mesh limit</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}