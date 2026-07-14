"use client";

import { useState } from "react";
import { Play, Pause, SkipBack, SkipForward, Repeat } from "lucide-react";

const TOTAL_SECONDS = 765; // 12:45
const CURRENT_SECONDS = 252; // 04:12

function formatTime(seconds: number): string {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
}

export function PlaybackControls() {
  const [playing, setPlaying] = useState(false);
  const [position, setPosition] = useState(CURRENT_SECONDS);

  return (
    <div className="bg-white border border-gray-200 rounded-xl p-4 space-y-4">
      {/* Seek bar */}
      <div className="space-y-1">
        <input
          type="range"
          min={0}
          max={TOTAL_SECONDS}
          value={position}
          onChange={(e) => setPosition(Number(e.target.value))}
          className="w-full accent-indigo-900 h-1.5 rounded-full appearance-none bg-gray-200 cursor-pointer"
        />
        <div className="flex justify-between text-xs text-gray-500 font-medium">
          <span>{formatTime(position)}</span>
          <span>{formatTime(TOTAL_SECONDS)}</span>
        </div>
      </div>

      {/* Controls */}
      <div className="flex items-center justify-between px-2">
        {/* Speed */}
        <button className="px-2 py-1 text-sm font-bold text-indigo-900 hover:bg-gray-100 rounded transition-colors">
          1.25x
        </button>

        {/* Main buttons */}
        <div className="flex items-center gap-4">
          <button className="p-2 rounded-full hover:bg-gray-100 transition-colors">
            <SkipBack className="w-6 h-6 text-indigo-900" />
          </button>
          <button
            onClick={() => setPlaying(!playing)}
            className="w-14 h-14 bg-indigo-900 text-white rounded-full flex items-center justify-center hover:bg-indigo-800 transition-all active:scale-95 shadow-md shadow-indigo-900/20"
          >
            {playing ? (
              <Pause className="w-8 h-8 fill-white" />
            ) : (
              <Play className="w-8 h-8 fill-white ml-1" />
            )}
          </button>
          <button className="p-2 rounded-full hover:bg-gray-100 transition-colors">
            <SkipForward className="w-6 h-6 text-indigo-900" />
          </button>
        </div>

        {/* Loop */}
        <button className="p-2 rounded-full hover:bg-gray-100 transition-colors">
          <Repeat className="w-5 h-5 text-gray-400" />
        </button>
      </div>
    </div>
  );
}
