import { Contact } from "@/components/contact";
import { Experience } from "@/components/experience";
import { Home } from "@/components/home";
import { PageLayout } from "@/components/layout";
import { ProjectList } from "@/components/project";
import { Skills } from "@/components/skills";

export function HomePage() {
  return (
    <PageLayout>
      <Home />
      <Experience />
      <Skills />
      <ProjectList />
      <Contact />
    </PageLayout>
  );
}
