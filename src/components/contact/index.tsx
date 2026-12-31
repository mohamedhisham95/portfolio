import { Github, Linkedin, Mail, MapPin, Phone } from "lucide-react";

import { FadeIn } from "@/components/motion/fade-in";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { contact } from "@/data/about";

export function Contact() {
  return (
    <section
      id="contact"
      className="container mx-auto max-w-4xl px-4 py-16 sm:px-6 sm:py-24"
    >
      <FadeIn>
        <div className="mb-8 text-center">
          <h2 className="text-3xl font-bold tracking-tight text-primary">
            Contact
          </h2>
          <p className="mt-2 text-sm text-muted-foreground sm:text-base">
            Open to discussing software engineering roles, collaborations, or
            interesting web projects.
          </p>
        </div>

        <Card className="border-border/70">
          <CardContent className="flex flex-col items-center gap-6 p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-center gap-6 text-sm text-muted-foreground">
              <a
                href={`mailto:${contact.email}`}
                className="flex items-center gap-2 transition-colors hover:text-foreground"
              >
                <Mail className="h-4 w-4 text-primary" />
                <span>{contact.email}</span>
              </a>

              <a
                href={`tel:${contact.mobile}`}
                className="flex items-center gap-2 transition-colors hover:text-foreground"
              >
                <Phone className="h-4 w-4 text-primary" />
                <span>{contact.mobile}</span>
              </a>

              <span className="flex items-center gap-2">
                <MapPin className="h-4 w-4 text-primary" />
                <span>{contact.address}</span>
              </span>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-3">
              <Button asChild>
                <a href={`mailto:${contact.email}`} className="gap-2">
                  <Mail className="h-4 w-4" />
                  <span>Send Email</span>
                </a>
              </Button>

              <Button asChild variant="outline">
                <a
                  href={contact.social.github}
                  target="_blank"
                  rel="noreferrer"
                  className="gap-2"
                >
                  <Github className="h-4 w-4" />
                  <span>GitHub</span>
                </a>
              </Button>

              <Button asChild variant="outline">
                <a
                  href={contact.social.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="gap-2"
                >
                  <Linkedin className="h-4 w-4" />
                  <span>LinkedIn</span>
                </a>
              </Button>
            </div>
          </CardContent>
        </Card>
      </FadeIn>
    </section>
  );
}
