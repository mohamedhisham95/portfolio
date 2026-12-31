import { Link, useParams } from "react-router-dom";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  CheckCircle2,
  ExternalLink,
  Github,
  Link2,
} from "lucide-react";

import { Carousel } from "@/components/project";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { HOME_URL } from "@/constants/routes";
import { project } from "@/data/project";

export function ProjectDetail() {
  const { slug } = useParams<{ slug: string }>();
  const data = project.find((item) => item.slug === slug);

  if (!data) {
    return (
      <section className="container mx-auto max-w-3xl px-4 py-24 text-center sm:px-6">
        <h1 className="text-2xl font-bold text-destructive">
          Project not found
        </h1>
        <p className="mt-2 text-muted-foreground">
          The project you are looking for does not exist or may have moved.
        </p>
        <Button asChild className="mt-6">
          <Link to={`${HOME_URL}#projects`} className="gap-2">
            <ArrowLeft className="h-4 w-4" />
            Back to Projects
          </Link>
        </Button>
      </section>
    );
  }

  return (
    <motion.section
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] as const }}
      className="container mx-auto max-w-5xl px-4 py-10 sm:px-6 sm:py-14"
    >
      <Button asChild variant="ghost" size="sm" className="mb-6 -ml-2">
        <Link to={`${HOME_URL}#projects`} className="gap-2">
          <ArrowLeft className="h-4 w-4" />
          Back to Projects
        </Link>
      </Button>

      <div className="space-y-4">
        <div className="flex flex-wrap items-center gap-2.5">
          <Badge variant={data.tier === "flagship" ? "default" : "secondary"}>
            {data.tier === "flagship" ? "Flagship" : "Experiment"}
          </Badge>
          <span className="flex items-center gap-1.5 text-sm text-muted-foreground">
            <Link2 className="h-4 w-4" />
            {data.associated}
          </span>
        </div>

        <h1 className="text-3xl font-bold tracking-tight text-primary sm:text-4xl">
          {data.name}
        </h1>

        <p className="max-w-3xl text-base leading-relaxed text-muted-foreground">
          {data.description}
        </p>

        <div className="flex flex-wrap items-center gap-3 pt-1">
          {data.livePreview && (
            <Button asChild className="gap-2">
              <a
                href={data.livePreview}
                target="_blank"
                rel="noreferrer"
                className="gap-2"
              >
                <ExternalLink className="h-4 w-4" />
                Live Preview
              </a>
            </Button>
          )}
          {data.sourceCode && (
            <Button asChild variant="secondary">
              <a
                href={data.sourceCode}
                target="_blank"
                rel="noreferrer"
                className="gap-2"
              >
                <Github className="h-4 w-4" />
                Source Code
              </a>
            </Button>
          )}
        </div>
      </div>

      <div className="mt-8">
        <Carousel screenshots={data.screenshots} />
      </div>

      <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2">
        <Card className="border-border/70">
          <CardHeader className="pb-2">
            <CardTitle className="text-lg">Problem</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm leading-relaxed text-muted-foreground">
              {data.problem}
            </p>
          </CardContent>
        </Card>

        <Card className="border-border/70">
          <CardHeader className="pb-2">
            <CardTitle className="text-lg">Solution</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm leading-relaxed text-muted-foreground">
              {data.solution}
            </p>
          </CardContent>
        </Card>
      </div>

      <div className="mt-5 grid grid-cols-1 gap-5 md:grid-cols-3">
        <Card className="border-border/70 md:col-span-2">
          <CardHeader className="pb-2">
            <CardTitle className="text-lg">Highlights</CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="space-y-2.5">
              {data.highlights.map((highlight) => (
                <li
                  key={highlight}
                  className="flex items-start gap-2.5 text-sm text-muted-foreground"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                  <span>{highlight}</span>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>

        <Card className="border-border/70">
          <CardHeader className="pb-2">
            <CardTitle className="text-lg">Tech Stack</CardTitle>
          </CardHeader>
          <CardContent className="flex flex-wrap gap-2">
            {data.stack.map((tech) => (
              <Badge key={tech} variant="secondary" className="font-normal">
                {tech}
              </Badge>
            ))}
          </CardContent>
        </Card>
      </div>
    </motion.section>
  );
}
