"use client";

import { useEffect, useState } from "react";
import { Menu, ArrowLeft, Share2 } from "lucide-react";

interface TopAppBarProps {
  variant: "home" | "player" | "profile";
  onMenuClick?: () => void;
  onBackClick?: () => void;
}

export function TopAppBar({ variant, onMenuClick, onBackClick }: TopAppBarProps) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`md:hidden fixed top-0 inset-x-0 z-50 bg-white border-gray-200 flex items-center justify-between px-4 h-16 transition-shadow ${
        scrolled ? "shadow-md border-b-0" : "border-b"
      }`}
    >
      <div className="flex items-center gap-4">
        {variant === "player" ? (
          <button
            onClick={onBackClick}
            className="p-2 rounded-full hover:bg-gray-100 transition-colors"
            aria-label="Go back"
          >
            <ArrowLeft className="w-6 h-6 text-indigo-900" />
          </button>
        ) : (
          <button
            onClick={onMenuClick}
            className="p-2 rounded-full hover:bg-gray-100 transition-colors"
            aria-label="Menu"
          >
            <Menu className="w-6 h-6 text-indigo-900" />
          </button>
        )}
        <h1 className="text-2xl font-semibold text-indigo-900">LingoBlog</h1>
      </div>

      <div className="flex items-center gap-3">
        {variant === "player" && (
          <button
            className="p-2 rounded-full hover:bg-gray-100 transition-colors"
            aria-label="Share"
          >
            <Share2 className="w-5 h-5 text-gray-500" />
          </button>
        )}
        {/* Avatar placeholder */}
        <div className="w-8 h-8 rounded-full bg-indigo-800 flex items-center justify-center">
          <span className="text-white text-xs font-bold">A</span>
        </div>
      </div>
    </header>
  );
}
