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
      <div className="max-w-lg mx-auto relative min-h-screen bg-gray-50">
        <TopAppBar variant={variant} />
        <main className="pt-20 pb-24">{children}</main>
        <BottomNav />
      </div>
    </div>
  );
}
