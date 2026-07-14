import { SearchBar } from "@/components/home/SearchBar";
import { DifficultyFilter } from "@/components/home/DifficultyFilter";
import { IndustryTags } from "@/components/home/IndustryTags";
import { ContinueListening } from "@/components/home/ContinueListening";
import { PodcastGrid } from "@/components/home/PodcastGrid";

export default function HomePage() {
  return (
    <div className="space-y-8">
      {/* Hero section — desktop two-column */}
      <section className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          <SearchBar />
          <DifficultyFilter />
          <IndustryTags />
        </div>
        {/* Continue Listening card sits beside on desktop */}
        <div className="lg:col-span-1">
          <ContinueListening />
        </div>
      </section>
      <PodcastGrid />
    </div>
  );
}
