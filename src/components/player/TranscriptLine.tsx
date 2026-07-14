"use client";

import type { TranscriptSegment, ActiveWord } from "@/lib/types";

interface TranscriptLineProps {
  segment: TranscriptSegment;
  isCurrent?: boolean;
  onWordTap?: (word: ActiveWord) => void;
}

export function TranscriptLine({
  segment,
  isCurrent,
  onWordTap,
}: TranscriptLineProps) {
  const renderEnglish = () => {
    if (!segment.activeWords || segment.activeWords.length === 0) {
      return segment.english;
    }

    // Split on word boundaries for active words
    const parts = segment.english.split(
      new RegExp(
        `(${segment.activeWords
          .map((aw) => aw.word.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"))
          .join("|")})`,
        "gi"
      )
    );

    return parts.map((part, i) => {
      const matchedWord = segment.activeWords?.find(
        (aw) => aw.word.toLowerCase() === part.toLowerCase()
      );
      if (matchedWord) {
        return (
          <span
            key={i}
            onClick={() => onWordTap?.(matchedWord)}
            className="px-1 rounded-sm cursor-pointer bg-indigo-900/10 border-b-2 border-indigo-900 hover:bg-indigo-900/20 transition-colors"
          >
            {part}
          </span>
        );
      }
      return <span key={i}>{part}</span>;
    });
  };

  return (
    <div
      className={`p-4 transition-all ${
        isCurrent
          ? "bg-white rounded-xl shadow-sm border border-gray-200 scale-[1.02]"
          : "opacity-60"
      }`}
    >
      <p
        className={`text-lg leading-relaxed mb-2 ${
          isCurrent ? "text-indigo-900 font-medium" : "text-gray-600"
        }`}
      >
        {renderEnglish()}
      </p>
      <p className={`text-base ${isCurrent ? "text-gray-700" : "text-gray-400"}`}>
        {segment.chinese}
      </p>
    </div>
  );
}
