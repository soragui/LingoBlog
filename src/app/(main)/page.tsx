import { SearchBar } from "@/components/home/SearchBar";
import { DifficultyFilter } from "@/components/home/DifficultyFilter";
import { IndustryTags } from "@/components/home/IndustryTags";
import { ContinueListening } from "@/components/home/ContinueListening";
import { PodcastGrid } from "@/components/home/PodcastGrid";

export default function HomePage() {
  return (
    <div className="px-4 space-y-8">
      <section className="mt-2">
        <SearchBar />
      </section>
      <DifficultyFilter />
      <IndustryTags />
      <ContinueListening />
      <PodcastGrid />
    </div>
  );
}
