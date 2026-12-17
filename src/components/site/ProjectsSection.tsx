"use client";

import { pickLocalized, useLanguage } from "@/components/i18n/LanguageProvider";
import { localizeSeedText } from "@/lib/i18n/localize-seed";
import type { Project } from "@/lib/cms/types";
import { Reveal, Stagger, StaggerItem } from "./motion";

type ProjectsSectionProps = {
  projects: Project[];
};

export function ProjectsSection({ projects }: ProjectsSectionProps) {
  const { lang, t } = useLanguage();
  const visible = projects
    .filter((p) => p.is_visible)
    .sort((a, b) => a.sort_order - b.sort_order);

  const ask = (projectId: string, projectTitle: string) => {
    window.dispatchEvent(
      new CustomEvent("dk:contact-intent", {
        detail: {
          intent: projectId === "p-workshops" ? "workshops" : "booking",
          project: projectTitle,
        },
      }),
    );
    document.getElementById("kontakt")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="projekty" className="border-b border-[var(--obramowanie)] bg-[var(--bialy)]">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
        <Reveal>
          <p className="section-eyebrow">{lang === "pl" ? "Projekty" : "Projects"}</p>
          <h2 className="section-title mt-3 text-3xl sm:text-4xl lg:text-5xl">{t.projects.title}</h2>
          <div className="hairline mt-5 max-w-md" />
        </Reveal>

        <Stagger className="mt-8 grid gap-5 sm:grid-cols-2" delay={0.1}>
          {visible.map((project) => {
            const title = pickLocalized(lang, project.title_pl, project.title_en);
            const description = pickLocalized(lang, project.description_pl, project.description_en);
            const tag = localizeSeedText(project.tag, lang);
            const subtitle = localizeSeedText(project.subtitle, lang);
            const lineup = localizeSeedText(project.lineup, lang);
            return (
              <StaggerItem key={project.id}>
                <article className="editorial-card flex h-full flex-col bg-[var(--papier)] p-5 sm:p-7">
                  <span className="font-mono text-[12px] font-bold uppercase tracking-[0.1em] text-[var(--czerwony-hover)]">
                    {tag}
                  </span>
                  <h3 className="mt-3 font-serif text-2xl font-semibold text-[var(--czarny)] sm:text-[1.7rem]">
                    {title}
                  </h3>
                  <p className="mt-2 text-[0.95rem] leading-relaxed text-[var(--czarny)]">{subtitle}</p>
                  <p className="mt-4 text-[0.95rem] leading-relaxed text-[var(--czarny)]">{lineup}</p>
                  <p className="mt-4 flex-1 text-[0.95rem] leading-relaxed text-[var(--tekst-pomocniczy)]">
                    {description}
                  </p>
                  <button
                    type="button"
                    onClick={() => ask(project.id, title)}
                    className="focus-ring mt-6 self-start border-b border-[var(--czerwony-hover)] pb-0.5 text-sm font-semibold text-[var(--czerwony-hover)] transition-colors hover:text-[var(--czerwony)] hover:border-[var(--czerwony)]"
                  >
                    {t.projects.ask}
                  </button>
                </article>
              </StaggerItem>
            );
          })}
        </Stagger>
      </div>
    </section>
  );
}
