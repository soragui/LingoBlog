"use client";

import { Bookmark, X } from "lucide-react";
import type { ActiveWord } from "@/lib/types";

interface WordPopupProps {
  word: ActiveWord | null;
  onClose: () => void;
}

export function WordPopup({ word, onClose }: WordPopupProps) {
  if (!word) return null;

  return (
    <div className="fixed bottom-24 left-1/2 -translate-x-1/2 w-[calc(100%-32px)] max-w-md bg-white border border-gray-300 shadow-xl rounded-xl p-4 z-[60]">
      <div className="flex justify-between items-start mb-2">
        <div>
          <h3 className="text-xl font-semibold text-indigo-900">{word.word}</h3>
          <p className="text-base text-gray-500">{word.chinese}</p>
        </div>
        <button
          onClick={onClose}
          className="p-1 rounded-full hover:bg-gray-100"
        >
          <X className="w-5 h-5" />
        </button>
      </div>
      <p className="text-base text-gray-600 mb-4">{word.definition}</p>
      <button className="w-full py-3 bg-indigo-900 text-white text-sm font-medium rounded-full flex items-center justify-center gap-2 hover:bg-indigo-800 transition-colors">
        <Bookmark className="w-5 h-5 fill-white" />
        Save to Wordbank
      </button>
    </div>
  );
}
