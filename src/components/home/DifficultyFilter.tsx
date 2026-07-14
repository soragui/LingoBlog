"use client";

import { useState } from "react";
import { Pill } from "@/components/ui/Pill";
import type { Level } from "@/lib/types";

const levels: Level[] = ["Beginner", "Intermediate", "Advanced", "Native/Business"];

export function DifficultyFilter() {
  const [active, setActive] = useState<Level>("Beginner");

  return (
    <section className="space-y-2">
      <h2 className="text-xl font-semibold text-gray-800">Difficulty Levels</h2>
      <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-hide">
        {levels.map((level) => (
          <Pill
            key={level}
            label={level}
            active={active === level}
            onClick={() => setActive(level)}
          />
        ))}
      </div>
    </section>
  );
}
