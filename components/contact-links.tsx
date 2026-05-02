import { ArrowUpRight, Github, Linkedin, Mail } from "lucide-react";
import { contacts, profile } from "@/data/content";

const iconMap = {
  mail: Mail,
  github: Github,
  linkedin: Linkedin,
};

export function ContactLinks() {
  return (
    <section id="contact" className="section-shell scroll-mt-24 py-20 md:py-28">
      <div className="grid gap-10 border-t border-border pt-12 md:grid-cols-[1fr_1.1fr] md:pt-16">
        <div>
          <p className="text-sm font-medium text-muted">Contact</p>
          <h2 className="mt-3 max-w-xl text-3xl font-semibold leading-tight text-foreground md:text-5xl">
            Let&apos;s build reliable AI systems.
          </h2>
          <p className="mt-6 max-w-md text-base leading-7 text-muted">
            {profile.availability}
          </p>
        </div>

        <div className="border-y border-border">
          {contacts.map((contact) => {
            const Icon = iconMap[contact.icon as keyof typeof iconMap];

            return (
              <a
                key={contact.label}
                href={contact.href}
                target={contact.href.startsWith("http") ? "_blank" : undefined}
                rel={contact.href.startsWith("http") ? "noreferrer" : undefined}
                className="group flex items-center justify-between gap-6 border-b border-border py-5 last:border-b-0"
              >
                <span className="flex min-w-0 items-center gap-4">
                  <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-md border border-border text-muted transition-colors group-hover:border-foreground group-hover:text-foreground">
                    <Icon aria-hidden="true" size={18} strokeWidth={1.8} />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-sm font-medium text-foreground">
                      {contact.label}
                    </span>
                    <span className="mt-1 block truncate text-sm text-muted">
                      {contact.value}
                    </span>
                  </span>
                </span>
                <ArrowUpRight
                  aria-hidden="true"
                  size={18}
                  strokeWidth={1.8}
                  className="shrink-0 text-muted transition-colors group-hover:text-foreground"
                />
              </a>
            );
          })}
        </div>
      </div>
    </section>
  );
}
