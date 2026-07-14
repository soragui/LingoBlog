import { Clock } from "lucide-react";
import type { PodcastEpisode } from "@/lib/types";

interface PodcastCardProps {
  podcast: PodcastEpisode;
  showProgress?: boolean;
}

function formatDuration(seconds: number): string {
  const mins = Math.floor(seconds / 60);
  return `${mins} min`;
}

export function PodcastCard({ podcast, showProgress }: PodcastCardProps) {
  return (
    <div className="flex gap-4 p-2 hover:bg-gray-50 transition-colors rounded-xl cursor-pointer group">
      {/* Artwork */}
      <div
        className={`w-24 h-24 rounded-lg bg-gradient-to-br ${podcast.gradient} flex-none flex items-center justify-center`}
      >
        <span className="text-white/60 text-2xl font-bold">
          {podcast.episode}
        </span>
      </div>

      {/* Info */}
      <div className="flex flex-col justify-center gap-1 min-w-0">
        <span className="text-xs font-semibold uppercase tracking-wider text-gray-400">
          {podcast.category}
        </span>
        <h4 className="text-base font-semibold text-gray-800 leading-tight truncate">
          {podcast.title}
        </h4>
        <div className="flex items-center gap-2 text-sm text-gray-500">
          <Clock className="w-4 h-4" />
          <span>{formatDuration(podcast.duration)}</span>
          <span className="w-1 h-1 rounded-full bg-gray-300" />
          <span>{podcast.level}</span>
        </div>
        {showProgress && podcast.progress !== undefined && (
          <div className="mt-2 space-y-1">
            <div className="w-full bg-gray-200 h-1.5 rounded-full overflow-hidden">
              <div
                className="bg-blue-600 h-full rounded-full"
                style={{ width: `${podcast.progress}%` }}
              />
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
