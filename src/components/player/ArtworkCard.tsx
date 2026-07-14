import type { PodcastEpisode } from "@/lib/types";

interface ArtworkCardProps {
  episode: PodcastEpisode;
}

export function ArtworkCard({ episode }: ArtworkCardProps) {
  return (
    <section className="space-y-4">
      {/* Artwork */}
      <div className="relative aspect-square w-full rounded-xl overflow-hidden bg-white border border-gray-200 shadow-sm group">
        <div
          className={`w-full h-full bg-gradient-to-br ${episode.gradient} flex items-center justify-center`}
        >
          <span className="text-white/40 text-8xl font-bold">
            {episode.episode}
          </span>
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
        <div className="absolute bottom-4 left-4">
          <span className="inline-block px-2 py-1 bg-indigo-900 text-white text-xs font-semibold rounded-md">
            {episode.levelCode} - {episode.level.toUpperCase()}
          </span>
        </div>
      </div>

      {/* Title */}
      <div className="text-center space-y-1">
        <h2 className="text-xl font-semibold text-indigo-900">
          {episode.title}
        </h2>
        <p className="text-base text-gray-500">
          LingoBlog Originals &bull; Ep. {episode.episode}
        </p>
      </div>
    </section>
  );
}
