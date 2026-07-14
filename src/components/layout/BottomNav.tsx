"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, Headphones, User } from "lucide-react";

const tabs = [
  { href: "/", label: "Home", Icon: Home },
  { href: "/player", label: "Player", Icon: Headphones },
  { href: "/profile", label: "Profile", Icon: User },
];

export function BottomNav() {
  const pathname = usePathname();

  return (
    <nav className="fixed bottom-0 w-full z-50 bg-white border-t border-gray-200 flex justify-around items-center h-20">
      {tabs.map(({ href, label, Icon }) => {
        const active = pathname === href;
        return (
          <Link
            key={href}
            href={href}
            className={`flex flex-col items-center justify-center gap-1 transition-colors ${
              active
                ? "text-indigo-900 font-semibold"
                : "text-gray-400 hover:text-indigo-900"
            }`}
          >
            <Icon
              className="w-6 h-6"
              fill={active ? "currentColor" : "none"}
              strokeWidth={active ? 2.5 : 2}
            />
            <span className="text-xs">{label}</span>
          </Link>
        );
      })}
    </nav>
  );
}
