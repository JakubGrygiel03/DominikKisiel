"use client";

import type { PublicCmsStore } from "@/lib/cms/types";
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

  return (
    <>
      <SiteNav />
      <main>
        <HeroSection settings={store.settings} featuredAlbum={featuredAlbum} />
        <ProjectsSection projects={store.projects} />
        <ListeningSection settings={store.settings} featuredAlbum={featuredAlbum} />
        <ConcertsSection concerts={store.concerts} settings={store.settings} />
        <DiscographySection albums={store.albums} />
        <EducationSection settings={store.settings} />
        <EpkSection settings={store.settings} />
        <ContactSection settings={store.settings} />
      </main>
      <SiteFooter settings={store.settings} />
    </>
  );
}