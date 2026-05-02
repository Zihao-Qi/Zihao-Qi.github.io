import { BriefcaseBusiness } from "lucide-react";
import { experience } from "@/data/content";
import { SectionHeading } from "@/components/section-heading";

export function ExperienceList() {
  return (
    <section id="experience" className="section-shell scroll-mt-24 py-20 md:py-28">
      <SectionHeading
        eyebrow="Experience"
        title="Research, teaching, and engineering practice."
        description="A background combining computer science research, machine learning instruction, and production-oriented software work."
      />

      <div className="border-y border-border">
        {experience.map((item) => (
          <article
            key={`${item.company}-${item.period}`}
            className="grid gap-5 border-b border-border py-7 last:border-b-0 md:grid-cols-[220px_1fr]"
          >
            <div className="flex items-center gap-3 text-sm text-muted">
              <BriefcaseBusiness aria-hidden="true" size={17} strokeWidth={1.8} />
              <span>{item.period}</span>
            </div>
            <div>
              <h3 className="text-xl font-semibold text-foreground">
                {item.role}, {item.company}
              </h3>
              <p className="mt-3 max-w-2xl text-base leading-7 text-muted">
                {item.detail}
              </p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
