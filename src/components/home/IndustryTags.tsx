import { Monitor, TrendingUp, Stethoscope, Palette, Gavel } from "lucide-react";
import type { Category } from "@/lib/types";

const categories: { label: Category; Icon: React.ComponentType<{ className?: string }> }[] = [
  { label: "Tech", Icon: Monitor },
  { label: "Business", Icon: TrendingUp },
  { label: "Healthcare", Icon: Stethoscope },
  { label: "Art", Icon: Palette },
  { label: "Law", Icon: Gavel },
];

export function IndustryTags() {
  return (
    <section className="space-y-2">
      <h2 className="text-xl font-semibold text-gray-800">Industries</h2>
      <div className="flex flex-wrap gap-2">
        {categories.map(({ label, Icon }) => (
          <button
            key={label}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-indigo-100 text-indigo-900 text-sm font-medium hover:bg-indigo-200 transition-colors cursor-pointer"
          >
            <Icon className="w-4 h-4" />
            {label}
          </button>
        ))}
      </div>
    </section>
  );
}
