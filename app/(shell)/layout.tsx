"use client";
import { HeroUIProvider } from "@heroui/react";
import { BlocksSidebar } from "@/components/blocks-sidebar";

export default function ShellLayout({ children }: { children: React.ReactNode }) {
  return (
    <HeroUIProvider>
      <div className="flex h-screen overflow-hidden bg-zinc-950 text-zinc-100">
        <BlocksSidebar />
        <main className="flex-1 flex flex-col overflow-hidden">
          {children}
        </main>
      </div>
    </HeroUIProvider>
  );
}
