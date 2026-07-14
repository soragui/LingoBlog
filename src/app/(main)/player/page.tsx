import { ArtworkCard } from "@/components/player/ArtworkCard";
import { PlaybackControls } from "@/components/player/PlaybackControls";
import { TranscriptPanel } from "@/components/player/TranscriptPanel";
import { podcasts } from "@/lib/data";

export default function PlayerPage() {
  const episode = podcasts[1]; // "Mastering Cross-Cultural Negotiations"

  return (
    <div>
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left: Artwork & Controls */}
        <section className="lg:col-span-4 lg:sticky lg:top-8 space-y-6">
          <ArtworkCard episode={episode} />
          <PlaybackControls />
        </section>

        {/* Right: Transcript */}
        <section className="lg:col-span-8">
          <TranscriptPanel />
        </section>
      </div>
    </div>
  );
}
