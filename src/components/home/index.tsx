import { motion, type Variants } from "framer-motion";
import { ArrowDown, FileUser, Github, Linkedin } from "lucide-react";

import { about } from "@/data/about";
import { Button } from "@/components/ui/button";

const container: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.08, delayChildren: 0.05 },
  },
};

const item: Variants = {
  hidden: { opacity: 0, y: 14 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.4, ease: [0.22, 1, 0.36, 1] as const },
  },
};

export function Home() {
  const { photo, name, role, tagline, description, resume, social } = about;

  return (
    <section
      id="about"
      className="container mx-auto max-w-4xl px-4 py-16 sm:px-6 sm:py-24"
    >
      <motion.div
        variants={container}
        initial="hidden"
        animate="visible"
        className="flex flex-col items-center gap-y-4 text-center"
      >
        {photo && (
          <motion.img
            variants={item}
            src={photo}
            alt={name}
            className="h-36 w-36 rounded-full border-2 border-primary/30 object-cover shadow-md sm:h-44 sm:w-44"
          />
        )}

        <motion.h1
          variants={item}
          className="text-4xl font-bold tracking-tight text-primary sm:text-5xl"
        >
          {name}
        </motion.h1>

        <motion.p
          variants={item}
          className="text-xl font-semibold text-foreground/90 sm:text-2xl"
        >
          {role}
        </motion.p>

        {tagline && (
          <motion.p
            variants={item}
            className="text-sm font-medium tracking-wide text-primary/80"
          >
            {tagline}
          </motion.p>
        )}

        <motion.p
          variants={item}
          className="mt-1 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg"
        >
          {description}
        </motion.p>

        <motion.div
          variants={item}
          className="mt-4 flex flex-wrap items-center justify-center gap-3"
        >
          <Button asChild className="font-semibold">
            <a href="#projects" className="gap-2">
              <span>View Projects</span>
              <ArrowDown className="h-4 w-4" />
            </a>
          </Button>

          <Button asChild variant="secondary" className="font-semibold">
            <a
              href={resume}
              rel="noreferrer"
              target="_blank"
              className="gap-2"
            >
              <FileUser className="h-4 w-4" />
              <span>Resume</span>
            </a>
          </Button>

          <Button asChild variant="outline" size="icon">
            <a
              href={social.github}
              rel="noreferrer"
              target="_blank"
              aria-label="GitHub"
            >
              <Github className="h-4 w-4" />
            </a>
          </Button>

          <Button asChild variant="outline" size="icon">
            <a
              href={social.linkedin}
              rel="noreferrer"
              target="_blank"
              aria-label="LinkedIn"
            >
              <Linkedin className="h-4 w-4" />
            </a>
          </Button>
        </motion.div>
      </motion.div>
    </section>
  );
}
