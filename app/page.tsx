import { ContactLinks } from "@/components/contact-links";
import { ExperienceList } from "@/components/experience-list";
import { Hero } from "@/components/hero";
import { PageTransition } from "@/components/page-transition";
import { ProjectGrid } from "@/components/project-grid";
import { SiteHeader } from "@/components/site-header";

export default function Home() {
  return (
    <PageTransition>
      <SiteHeader />
      <main>
        <Hero />
        <ProjectGrid />
        <ExperienceList />
        <ContactLinks />
      </main>
    </PageTransition>
  );
}
