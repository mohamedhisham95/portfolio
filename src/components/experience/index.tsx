import {
  BriefcaseBusiness,
  Calendar,
  CheckCircle2,
  Globe,
  History,
  MapPin,
  School,
} from "lucide-react";

import { FadeIn } from "@/components/motion/fade-in";
import { experience } from "@/data/experience";
import { courses, education } from "@/data/education";

export function Experience() {
  if (!experience.length) return null;

  return (
    <section
      id="experience"
      className="container mx-auto max-w-5xl px-4 py-16 sm:px-6 sm:py-20"
    >
      <FadeIn>
        <div className="mb-10 text-center">
          <h2 className="text-3xl font-bold tracking-tight text-primary">
            Experience
          </h2>
          <p className="mt-2 text-sm text-muted-foreground sm:text-base">
            Roles and impact across web engineering teams.
          </p>
        </div>

        <div className="mx-auto max-w-3xl">
          {experience.map((item) => (
            <div key={item.id} className="group flex gap-x-5 sm:gap-x-8">
              <div className="relative after:absolute after:bottom-0 after:start-3.5 after:top-7 after:w-px after:-translate-x-[0.5px] after:bg-border group-last:after:hidden">
                <div className="relative z-10 flex size-7 items-center justify-center">
                  <div className="size-2.5 rounded-full bg-primary" />
                </div>
              </div>

              <div className="mb-6 grow rounded-lg border border-border/70 bg-card p-5 shadow-sm transition-shadow hover:shadow-md">
                <div className="flex items-center gap-x-3 text-lg font-semibold text-primary">
                  <img
                    src={item.icon}
                    alt={`${item.organisation} logo`}
                    className="h-10 w-10 rounded object-contain"
                  />
                  <span>{item.organisation}</span>
                </div>

                <div className="mt-3 flex flex-wrap gap-x-5 gap-y-1.5 text-sm text-muted-foreground">
                  <span className="flex items-center gap-x-1.5">
                    <BriefcaseBusiness className="h-4 w-4 shrink-0" />
                    {item.designation.role.trim()}
                  </span>
                  <span className="flex items-center gap-x-1.5">
                    <History className="h-4 w-4 shrink-0" />
                    {item.designation.period}
                  </span>
                  <span className="flex items-center gap-x-1.5">
                    <MapPin className="h-4 w-4 shrink-0" />
                    {item.location}
                  </span>
                </div>

                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  {item.description}
                </p>

                {item.highlights.length > 0 && (
                  <ul className="mt-3 space-y-2">
                    {item.highlights.map((bullet) => (
                      <li
                        key={bullet}
                        className="flex items-start gap-2 text-sm leading-relaxed text-muted-foreground"
                      >
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary/80" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </div>
          ))}
        </div>

        {(education.length > 0 || courses.length > 0) && (
          <div className="mx-auto mt-12 max-w-4xl">
            <h3 className="mb-6 text-center text-xl font-semibold text-foreground">
              Education &amp; Certifications
            </h3>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {education.map((edu) => (
                <div
                  key={`edu-${edu.id}`}
                  className="flex items-start gap-3 rounded-lg border border-border/60 bg-card p-4"
                >
                  <img
                    src={edu.logo}
                    alt={edu.institute}
                    className="h-10 w-10 shrink-0 rounded object-cover"
                  />
                  <div className="min-w-0 space-y-1">
                    <p className="font-semibold text-foreground">
                      {edu.degree}
                    </p>
                    <p className="flex items-center gap-1.5 text-sm text-muted-foreground">
                      <School className="h-3.5 w-3.5 shrink-0" />
                      <span className="truncate">{edu.institute}</span>
                    </p>
                    <p className="flex items-center gap-3 text-xs text-muted-foreground">
                      <span className="flex items-center gap-1">
                        <Calendar className="h-3 w-3" />
                        {edu.year}
                      </span>
                      <span className="flex items-center gap-1">
                        <MapPin className="h-3 w-3" />
                        {edu.location}
                      </span>
                    </p>
                  </div>
                </div>
              ))}

              {courses.map((course) => (
                <div
                  key={`course-${course.id}`}
                  className="flex items-start gap-3 rounded-lg border border-border/60 bg-card p-4"
                >
                  <img
                    src={course.logo}
                    alt={course.institute}
                    className="h-10 w-10 shrink-0 rounded object-contain"
                  />
                  <div className="min-w-0 space-y-1">
                    <p className="font-semibold text-foreground">
                      {course.degree}
                    </p>
                    <p className="flex items-center gap-1.5 text-sm text-muted-foreground">
                      <School className="h-3.5 w-3.5 shrink-0" />
                      <span className="truncate">{course.institute}</span>
                    </p>
                    <p className="flex items-center gap-3 text-xs text-muted-foreground">
                      <span className="flex items-center gap-1">
                        <Calendar className="h-3 w-3" />
                        {course.year}
                      </span>
                      <span className="flex items-center gap-1">
                        {course.location === "Online" ? (
                          <Globe className="h-3 w-3" />
                        ) : (
                          <MapPin className="h-3 w-3" />
                        )}
                        {course.location}
                      </span>
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </FadeIn>
    </section>
  );
}
