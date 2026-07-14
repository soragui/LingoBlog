import type { ReactNode } from "react";

interface PillProps {
  label: string;
  active?: boolean;
  icon?: ReactNode;
  onClick?: () => void;
  className?: string;
}

export function Pill({ label, active, icon, onClick, className = "" }: PillProps) {
  const base =
    "inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-medium transition-colors";
  const activeStyle = active
    ? "bg-indigo-900 text-white"
    : "bg-white text-gray-600 border border-gray-200 hover:bg-gray-100";

  return (
    <button onClick={onClick} className={`${base} ${activeStyle} ${className}`}>
      {icon}
      {label}
    </button>
  );
}
