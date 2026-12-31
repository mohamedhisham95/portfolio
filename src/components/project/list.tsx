import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, ExternalLink, Github, Link2 } from "lucide-react";

import { FadeIn } from "@/components/motion/fade-in";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  project_category_list,
  type ProjectFilter,
} from "@/constants/miscellaneous";
import { getProjectDetailUrl } from "@/constants/routes";
import { project } from "@/data/project";

export function ProjectList() {
  const [activeCategory, setActiveCategory] = useState<ProjectFilter>("all");

  const filteredProjects = useMemo(() => {
    if (activeCategory === "all") return project;
    return project.filter((item) => item.tier === activeCategory);
  }, [activeCategory]);

  return (
    <section
      id="projects"
      className="container mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20"
    >
      <FadeIn>
        <div className="mb-8 text-center">
          <h2 className="text-3xl font-bold tracking-tight text-primary">
            Projects
          </h2>
          <p className="mt-2 text-sm text-muted-foreground sm:text-base">
            Selected production work and hands-on experiments.
          </p>
        </div>

        <div
          className="mb-8 flex justify-center"
          role="tablist"
          aria-label="Filter projects"
        >
          <div className="inline-flex rounded-lg border border-border/70 bg-muted/60 p-1">
            {project_category_list.map((tab) => {
              const isActive = activeCategory === tab.value;
              return (
                <button
                  key={tab.value}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(tab.value)}
                  className={`relative rounded-md px-4 py-1.5 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
                    isActive
                      ? "text-foreground"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="activeProjectTab"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                      className="absolute inset-0 rounded-md bg-background shadow-sm"
                    />
                  )}
                  <span className="relative z-10">{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        <motion.div
          layout
          className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((item) => {
              const detailUrl = getProjectDetailUrl(item.slug);
              const cover = item.screenshots[0];

              return (
                <motion.div
                  key={item.slug}
                  layout
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] as const }}
                  className="flex"
                >
                  <Card className="group flex h-full w-full flex-col overflow-hidden border-border/70 transition-all duration-200 hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-md">
                    <Link
                      to={detailUrl}
                      className="flex flex-1 flex-col focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring"
                    >
                      {cover ? (
                        <div className="relative h-44 w-full overflow-hidden border-b border-border/60 bg-muted">
                          <img
                            src={cover}
                            alt={`${item.name} preview`}
                            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                            loading="lazy"
                          />
                        </div>
                      ) : (
                        <div className="flex h-44 w-full items-center justify-center border-b border-border/60 bg-muted/50 px-4 text-center text-sm text-muted-foreground">
                          {item.projectDomain} Application
                        </div>
                      )}

                      <CardHeader className="pb-2">
                        <div className="mb-2 flex items-center justify-between gap-2">
                          <Badge
                            variant={
                              item.tier === "flagship" ? "default" : "secondary"
                            }
                          >
                            {item.tier === "flagship"
                              ? "Flagship"
                              : "Experiment"}
                          </Badge>
                          <ArrowUpRight className="h-4 w-4 text-muted-foreground transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-primary" />
                        </div>
                        <CardTitle className="text-lg text-primary">
                          {item.name}
                        </CardTitle>
                        <CardDescription className="flex items-center gap-x-1.5">
                          <Link2 className="h-3.5 w-3.5" />
                          <span>{item.associated}</span>
                        </CardDescription>
                      </CardHeader>

                      <CardContent className="flex flex-1 flex-col gap-3">
                        <p className="line-clamp-3 text-sm leading-relaxed text-muted-foreground">
                          {item.description}
                        </p>
                        <div className="mt-auto flex flex-wrap gap-1.5">
                          {item.stack.slice(0, 4).map((tech) => (
                            <Badge
                              key={tech}
                              variant="outline"
                              className="text-xs font-normal"
                            >
                              {tech}
                            </Badge>
                          ))}
                          {item.stack.length > 4 && (
                            <Badge
                              variant="outline"
                              className="text-xs font-normal text-muted-foreground"
                            >
                              +{item.stack.length - 4}
                            </Badge>
                          )}
                        </div>
                      </CardContent>
                    </Link>

                    <CardFooter className="flex items-center gap-2 border-t border-border/50 pt-3">
                      <Button variant="ghost" size="sm" asChild>
                        <Link to={detailUrl}>Details</Link>
                      </Button>

                      <div className="ml-auto flex items-center gap-2">
                        {item.sourceCode && (
                          <Button variant="secondary" size="sm" asChild>
                            <a
                              target="_blank"
                              rel="noreferrer"
                              href={item.sourceCode}
                              aria-label={`${item.name} source code`}
                            >
                              <Github className="h-4 w-4" />
                            </a>
                          </Button>
                        )}
                        {item.livePreview && (
                          <Button variant="secondary" size="sm" asChild>
                            <a
                              target="_blank"
                              rel="noreferrer"
                              href={item.livePreview}
                              aria-label={`${item.name} live preview`}
                            >
                              <ExternalLink className="h-4 w-4" />
                            </a>
                          </Button>
                        )}
                      </div>
                    </CardFooter>
                  </Card>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </FadeIn>
    </section>
  );
}
