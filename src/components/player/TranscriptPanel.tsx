"use client";

import { useState, useRef, useEffect } from "react";
import { Info } from "lucide-react";
import { TranscriptLine } from "./TranscriptLine";
import { WordPopup } from "./WordPopup";
import { transcript } from "@/lib/data";
import type { ActiveWord } from "@/lib/types";

export function TranscriptPanel() {
  const [activeIdx] = useState(1);
  const [autoScroll, setAutoScroll] = useState(true);
  const [selectedWord, setSelectedWord] = useState<ActiveWord | null>(null);
  const currentRef = useRef<HTMLDivElement>(null);

  // Jump to active sentence on mount
  useEffect(() => {
    if (autoScroll && currentRef.current) {
      currentRef.current.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  }, [autoScroll]);

  // Auto-dismiss word popup after 8s
  useEffect(() => {
    if (!selectedWord) return;
    const timer = setTimeout(() => setSelectedWord(null), 8000);
    return () => clearTimeout(timer);
  }, [selectedWord]);

  return (
    <section className="space-y-4">
      {/* Header */}
      <div className="flex items-center justify-between pb-2 border-b border-gray-200">
        <div className="flex items-center gap-1 text-gray-500 text-sm">
          <Info className="w-4 h-4" />
          <span>Tap any English word to see its definition.</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-xs text-gray-400 font-semibold">AUTO-SCROLL</span>
          <button
            onClick={() => setAutoScroll(!autoScroll)}
            className={`w-8 h-4 rounded-full relative transition-colors ${
              autoScroll ? "bg-indigo-800" : "bg-gray-300"
            }`}
          >
            <div
              className={`absolute top-0.5 w-3 h-3 bg-white rounded-full transition-transform ${
                autoScroll ? "right-0.5" : "left-0.5"
              }`}
            />
          </button>
        </div>
      </div>

      {/* Transcript lines */}
      <div className="space-y-4" ref={currentRef}>
        {transcript.map((seg, i) => (
          <TranscriptLine
            key={seg.id}
            segment={seg}
            isCurrent={i === activeIdx}
            onWordTap={setSelectedWord}
          />
        ))}
      </div>

      {/* Word Popup */}
      <WordPopup word={selectedWord} onClose={() => setSelectedWord(null)} />
    </section>
  );
}
