"use client";

import { usePathname } from "next/navigation";

export function PageTransition({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  return (
    <div key={pathname} className="min-h-screen animate-page-in bg-background">
      {children}
    </div>
  );
}
