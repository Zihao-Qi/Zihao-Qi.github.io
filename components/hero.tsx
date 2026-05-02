import Image from "next/image";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { profile } from "@/data/content";
import { assetPath } from "@/lib/assets";

export function Hero() {
  return (
    <section id="top" className="section-shell pb-20 pt-16 md:pb-24 md:pt-24">
      <div className="grid min-h-[70svh] content-center gap-12">
        <div className="max-w-4xl animate-section-in">
          <p className="mb-5 text-sm font-medium text-muted">{profile.role}</p>
          <h1 className="max-w-4xl text-5xl font-semibold leading-[1.02] text-foreground md:text-7xl">
            {profile.headline}
          </h1>
          <p className="mt-7 max-w-2xl text-lg leading-8 text-muted md:text-xl md:leading-9">
            {profile.intro}
          </p>
          <div className="mt-10 flex flex-col gap-3 sm:flex-row">
            <a
              href="#work"
              className="inline-flex h-11 items-center justify-center gap-2 rounded-md bg-foreground px-4 text-sm font-medium text-background transition-colors hover:bg-accent hover:text-accent-foreground"
            >
              View work
              <ArrowDown aria-hidden="true" size={16} strokeWidth={1.8} />
            </a>
            <a
              href="#contact"
              className="inline-flex h-11 items-center justify-center gap-2 rounded-md border border-border px-4 text-sm font-medium text-foreground transition-colors hover:border-foreground"
            >
              Start a conversation
              <ArrowUpRight aria-hidden="true" size={16} strokeWidth={1.8} />
            </a>
          </div>
        </div>

        <figure className="animate-section-in overflow-hidden rounded-lg border border-border bg-subtle shadow-soft dark:shadow-soft-dark [animation-delay:120ms]">
          <Image
            src={assetPath("/projects/portfolio-system.svg")}
            alt="Minimal interface preview representing selected portfolio work"
            className="h-auto w-full"
            width={1120}
            height={440}
            priority
          />
        </figure>
      </div>
    </section>
  );
}
