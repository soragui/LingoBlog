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
    <>
      {/* Mobile: bottom nav bar */}
      <nav className="md:hidden fixed bottom-0 inset-x-0 z-50 bg-white border-t border-gray-200 flex justify-around items-center h-20">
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

      {/* Desktop: left sidebar */}
      <aside className="hidden md:flex md:flex-col md:fixed md:left-0 md:top-0 md:bottom-0 md:w-64 md:bg-white md:border-r md:border-gray-200 md:z-40">
        {/* Brand */}
        <div className="flex items-center gap-3 px-6 h-16 border-b border-gray-100">
          <div className="w-8 h-8 rounded-lg bg-indigo-900 flex items-center justify-center">
            <span className="text-white font-bold text-sm">L</span>
          </div>
          <h1 className="text-xl font-semibold text-indigo-900">LingoBlog</h1>
        </div>

        {/* Nav items */}
        <nav className="flex-1 py-4 px-3 space-y-1">
          {tabs.map(({ href, label, Icon }) => {
            const active = pathname === href;
            return (
              <Link
                key={href}
                href={href}
                className={`flex items-center gap-3 px-3 py-3 rounded-lg transition-colors ${
                  active
                    ? "bg-indigo-50 text-indigo-900 font-semibold"
                    : "text-gray-500 hover:bg-gray-50 hover:text-gray-800"
                }`}
              >
                <Icon
                  className="w-5 h-5"
                  fill={active ? "currentColor" : "none"}
                  strokeWidth={active ? 2.5 : 2}
                />
                <span className="text-sm">{label}</span>
              </Link>
            );
          })}
        </nav>

        {/* User footer */}
        <div className="px-6 py-4 border-t border-gray-100">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-indigo-800 flex items-center justify-center">
              <span className="text-white text-xs font-bold">A</span>
            </div>
            <div className="text-sm">
              <p className="font-medium text-gray-800">Academic Learner</p>
              <p className="text-xs text-gray-400">B2 · Intermediate</p>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
}
