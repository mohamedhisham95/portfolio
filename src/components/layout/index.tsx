import React, { useEffect } from "react";
import { useLocation } from "react-router-dom";

import { Header } from "@/components/header";
import { about } from "@/data/about";

export function PageLayout({ children }: { children: React.ReactNode }) {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const id = hash.replace("#", "");
      const el = document.getElementById(id);
      if (el) {
        // Delay slightly so route content finishes mounting before scrolling
        requestAnimationFrame(() => {
          el.scrollIntoView({ behavior: "smooth" });
        });
        return;
      }
    }
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [pathname, hash]);

  return (
    <div className="flex min-h-screen w-full flex-col font-ubuntu">
      <Header />
      <main className="flex-1">{children}</main>
      <footer className="border-t border-border/60 py-6">
        <div className="container mx-auto max-w-6xl px-4 text-center text-sm text-muted-foreground sm:px-6">
          © {new Date().getFullYear()} {about.name}. Built with React, Vite &amp;
          Tailwind CSS.
        </div>
      </footer>
    </div>
  );
}
