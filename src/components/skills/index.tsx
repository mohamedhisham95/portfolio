import { FadeIn } from "@/components/motion/fade-in";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { skills } from "@/data/skills";

export function Skills() {
  return (
    <section
      id="skills"
      className="container mx-auto max-w-5xl px-4 py-16 sm:px-6 sm:py-20"
    >
      <FadeIn>
        <div className="mb-10 text-center">
          <h2 className="text-3xl font-bold tracking-tight text-primary">
            Skills
          </h2>
          <p className="mt-2 text-sm text-muted-foreground sm:text-base">
            Core technologies and tools used across shipped products and
            experiments.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {skills.map((group) => (
            <Card key={group.category} className="border-border/70">
              <CardHeader className="pb-3">
                <CardTitle className="text-lg text-foreground">
                  {group.category}
                </CardTitle>
              </CardHeader>
              <CardContent className="flex flex-wrap gap-2">
                {group.items.map((skill) => (
                  <Badge key={skill} variant="secondary" className="font-normal">
                    {skill}
                  </Badge>
                ))}
              </CardContent>
            </Card>
          ))}
        </div>
      </FadeIn>
    </section>
  );
}
