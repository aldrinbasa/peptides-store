import type { ReactNode } from "react";
import { Header } from "./Header";
import { Footer } from "./Footer";

interface SiteLayoutProps {
  children: ReactNode;
}

export function SiteLayout({ children }: SiteLayoutProps) {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1 max-w-[1600px] mx-auto w-full px-4 md:px-6 py-8">
        {children}
      </main>
      <Footer />
    </div>
  );
}
