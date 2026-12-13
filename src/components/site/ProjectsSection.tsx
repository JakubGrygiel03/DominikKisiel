"use client";

import { pickLocalized, useLanguage } from "@/components/i18n/LanguageProvider";
import type { Project } from "@/lib/cms/types";

type ProjectsSectionProps = {
  projects: Project[];
};

export function ProjectsSection({ projects }: ProjectsSectionProps) {
  const { lang, t } = useLanguage();
  const visible = projects
    .filter((p) => p.is_visible)
    .sort((a, b) => a.sort_order - b.sort_order);

  return (
    <section id="projekty" className="border-b border-[var(--obramowanie)] bg-[var(--papier)]">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24">
        <h2 className="font-serif text-3xl font-medium sm:text-4xl">{t.projects.title}</h2>
        <div className="mt-10 grid gap-5 sm:grid-cols-2">
          {visible.map((project) => {
            const title = pickLocalized(lang, project.title_pl, project.title_en);
            const description = pickLocalized(lang, project.description_pl, project.description_en);
            return (
              <article
                key={project.id}
                className="flex flex-col rounded-sm border border-[var(--obramowanie)] bg-[var(--bialy)] p-5 sm:p-6"
              >
                <span className="font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-[var(--czerwony)]">
                  {project.tag}
                </span>
                <h3 className="mt-2 font-serif text-xl font-medium text-[var(--czarny)] sm:text-2xl">
                  {title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[var(--czarny)]">
                  {project.subtitle}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-[var(--czarny)]">
                  {project.lineup}
                </p>
                <p className="mt-4 flex-1 text-sm leading-relaxed text-[var(--czarny)]">
                  {description}
                </p>
                <a
                  href={`#kontakt`}
                  className="focus-ring mt-5 inline-flex border-b border-[var(--czerwony)] pb-0.5 text-sm font-medium text-[var(--czerwony)] hover:text-[var(--czerwony-hover)] hover:border-[var(--czerwony-hover)]"
                >
                  {t.projects.ask}
                </a>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}