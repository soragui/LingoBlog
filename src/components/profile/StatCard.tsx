import type { ReactNode } from "react";

interface StatCardProps {
  icon: ReactNode;
  value: string;
  label: string;
}

export function StatCard({ icon, value, label }: StatCardProps) {
  return (
    <div className="bg-white border border-gray-200 rounded-xl p-4 flex flex-col items-center justify-center hover:shadow-md transition-shadow">
      <div className="text-indigo-900 mb-1">{icon}</div>
      <span className="text-xl font-semibold text-indigo-900">{value}</span>
      <span className="text-xs text-gray-500">{label}</span>
    </div>
  );
}
