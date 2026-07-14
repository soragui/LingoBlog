import { PodcastCard } from "@/components/ui/PodcastCard";
import { podcasts } from "@/lib/data";

export function PodcastGrid() {
  return (
    <section className="space-y-2 pb-10">
      <div className="flex justify-between items-center">
        <h2 className="text-xl font-semibold text-gray-800">Featured Podcasts</h2>
        <button className="text-indigo-900 text-sm font-medium hover:underline">
          View All
        </button>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {podcasts.slice(1).map((podcast) => (
          <PodcastCard key={podcast.id} podcast={podcast} />
        ))}
      </div>
    </section>
  );
}
