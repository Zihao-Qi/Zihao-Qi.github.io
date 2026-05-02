import { ArrowUpRight } from "lucide-react";
import { navigation, profile } from "@/data/content";
import { ThemeToggle } from "@/components/theme-toggle";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-border/70 bg-background/88 backdrop-blur-xl">
      <div className="section-shell flex h-16 items-center justify-between gap-6">
        <a
          href="#top"
          className="text-sm font-semibold text-foreground transition-colors hover:text-accent"
        >
          {profile.name}
        </a>

        <nav aria-label="Primary navigation" className="hidden items-center gap-7 md:flex">
          {navigation.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm text-muted transition-colors hover:text-foreground"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <ThemeToggle />
          <a
            href="#contact"
            className="inline-flex h-10 items-center gap-2 rounded-md border border-border px-3 text-sm font-medium text-foreground transition-colors hover:border-foreground hover:bg-foreground hover:text-background"
          >
            Contact
            <ArrowUpRight aria-hidden="true" size={16} strokeWidth={1.8} />
          </a>
        </div>
      </div>
    </header>
  );
}
