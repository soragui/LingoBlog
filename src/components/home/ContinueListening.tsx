import { Play } from "lucide-react";
import { podcasts } from "@/lib/data";

function formatTime(seconds: number): string {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${mins}:${secs.toString().padStart(2, "0")}`;
}

export function ContinueListening() {
  const active = podcasts[0];
  if (!active.progress) return null;

  const elapsed = Math.round((active.progress / 100) * active.duration);

  return (
    <section className="space-y-2">
      <h2 className="text-xl font-semibold text-gray-800">Continue Listening</h2>
      <div className="bg-white border border-gray-200 rounded-xl p-4 flex gap-4 items-center cursor-pointer hover:shadow-md transition-shadow group">
        {/* Artwork */}
        <div
          className={`w-20 h-20 rounded-lg bg-gradient-to-br ${active.gradient} flex-none flex items-center justify-center`}
        >
          <span className="text-white/60 text-xl font-bold">{active.episode}</span>
        </div>

        {/* Content */}
        <div className="flex-1 min-w-0 space-y-2">
          <div className="flex justify-between items-start">
            <div>
              <h3 className="text-lg font-semibold text-indigo-900">
                {active.title}
              </h3>
              <p className="text-sm text-gray-500">
                {active.category} &bull; {active.levelCode} {active.level}
              </p>
            </div>
            <Play className="w-8 h-8 text-indigo-900 fill-indigo-900 group-hover:scale-110 transition-transform" />
          </div>

          {/* Progress bar */}
          <div className="space-y-1">
            <div className="w-full bg-gray-200 h-2 rounded-full overflow-hidden">
              <div
                className="bg-blue-600 h-full rounded-full"
                style={{ width: `${active.progress}%` }}
              />
            </div>
            <div className="flex justify-between text-xs text-gray-400 font-medium">
              <span>{formatTime(elapsed)}</span>
              <span>{formatTime(active.duration)}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
