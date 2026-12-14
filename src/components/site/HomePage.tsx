"use client";

import { Fragment } from "react";
import type { PublicCmsStore } from "@/lib/cms/types";
import {
  normalizeSectionOrder,
  type HomepageSectionId,
} from "@/lib/site/sections";
import { SiteNav } from "./SiteNav";
import { SiteFooter } from "./SiteFooter";
import { HeroSection } from "./HeroSection";
import { ProjectsSection } from "./ProjectsSection";
import { ListeningSection } from "./ListeningSection";
import { ConcertsSection } from "./ConcertsSection";
import { DiscographySection } from "./DiscographySection";
import { EducationSection } from "./EducationSection";
import { EpkSection } from "./EpkSection";
import { ContactSection } from "./ContactSection";

type HomePageProps = {
  store: PublicCmsStore;
};

export function HomePage({ store }: HomePageProps) {
  const featuredAlbum =
    store.albums.find((a) => a.is_featured_hero) ??
    store.albums.slice().sort((a, b) => a.sort_order - b.sort_order)[0];

  const order = normalizeSectionOrder(store.settings.section_order);

  const sections: Record<HomepageSectionId, React.ReactNode> = {
    hero: <HeroSection settings={store.settings} featuredAlbum={featuredAlbum} />,
    projekty: <ProjectsSection projects={store.projects} />,
    odsluch: (
      <ListeningSection settings={store.settings} featuredAlbum={featuredAlbum} />
    ),
    koncerty: <ConcertsSection concerts={store.concerts} settings={store.settings} />,
    dyskografia: <DiscographySection albums={store.albums} />,
    edukacja: <EducationSection settings={store.settings} />,
    epk: <EpkSection settings={store.settings} />,
    kontakt: <ContactSection settings={store.settings} />,
  };

  return (
    <>
      <SiteNav sectionOrder={order} />
      <main>
        {order.map((id) => (
          <Fragment key={id}>{sections[id]}</Fragment>
        ))}
      </main>
      <SiteFooter settings={store.settings} />
    </>
  );
}
