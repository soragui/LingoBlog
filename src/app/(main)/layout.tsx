"use client";

import { usePathname } from "next/navigation";
import { TopAppBar } from "@/components/layout/TopAppBar";
import { BottomNav } from "@/components/layout/BottomNav";

export default function MainLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();

  const variant =
    pathname === "/player" ? "player" : pathname === "/profile" ? "profile" : "home";

  return (
    <div className="min-h-screen bg-gray-50">
      <TopAppBar variant={variant} />
      <BottomNav />

      {/* Content: offset for desktop sidebar */}
      <main className="pt-20 pb-24 md:pt-8 md:pb-8 md:ml-64">
        <div className="max-w-6xl mx-auto px-4 md:px-8">
          {children}
        </div>
      </main>
    </div>
  );
}
