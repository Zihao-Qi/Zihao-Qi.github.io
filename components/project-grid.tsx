import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { projects } from "@/data/content";
import { SectionHeading } from "@/components/section-heading";

export function ProjectGrid() {
  return (
    <section id="work" className="section-shell scroll-mt-24 py-20 md:py-28">
      <SectionHeading
        eyebrow="Selected work"
        title="Applied systems with research depth."
        description="Selected projects spanning AI products, distributed infrastructure, and formal reasoning."
      />

      <div className="grid gap-5 md:grid-cols-3">
        {projects.map((project) => {
          const isExternal = project.href.startsWith("http");

          return (
            <a
              key={project.title}
              href={project.href}
              target={isExternal ? "_blank" : undefined}
              rel={isExternal ? "noreferrer" : undefined}
              className="group rounded-lg border border-border bg-background p-3 transition-colors hover:border-foreground"
            >
              <span className="block overflow-hidden rounded-md bg-subtle">
                <Image
                  src={project.image}
                  alt={`${project.title} project preview`}
                  width={720}
                  height={520}
                  className="aspect-[4/3] h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.045]"
                />
              </span>

              <span className="mt-5 flex items-start justify-between gap-4">
                <span>
                  <span className="block text-xs font-medium uppercase text-muted">
                    {project.type} / {project.year}
                  </span>
                  <span className="mt-2 block text-xl font-semibold text-foreground">
                    {project.title}
                  </span>
                </span>
                <ArrowUpRight
                  aria-hidden="true"
                  size={18}
                  strokeWidth={1.8}
                  className="mt-1 shrink-0 text-muted transition-colors group-hover:text-foreground"
                />
              </span>

              <span className="mt-4 block text-sm leading-6 text-muted">
                {project.summary}
              </span>
              <span className="mt-5 block text-xs font-medium text-foreground">
                {project.stack.join(" / ")}
              </span>
            </a>
          );
        })}
      </div>
    </section>
  );
}
