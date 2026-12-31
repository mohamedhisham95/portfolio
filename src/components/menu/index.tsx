import { Link } from "react-router-dom";

import { menu } from "@/constants/menu";
import { cn } from "@/lib/utils";

export function Menu() {
  return (
    <nav
      aria-label="Section navigation"
      className="flex items-center justify-center gap-2 border-t border-border/60 bg-background py-3"
    >
      {menu.map((item) => (
        <Link
          key={item.sectionId}
          to={item.href}
          className={cn(
            "rounded-md px-3 py-1.5 text-sm font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
          )}
        >
          {item.label}
        </Link>
      ))}
    </nav>
  );
}
