import { Search } from "lucide-react";

export function SearchBar() {
  return (
    <div className="relative">
      <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
      <input
        className="w-full h-14 pl-12 pr-4 bg-white border border-gray-200 rounded-xl focus:border-indigo-900 focus:ring-1 focus:ring-indigo-900 outline-none transition-all text-base text-gray-800 placeholder:text-gray-400"
        placeholder="Search lessons, vocabulary, or industries..."
        type="text"
      />
    </div>
  );
}
