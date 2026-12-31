"use client";

import { deleteCatalogItem, moveCatalogItem, publishCatalogItem, saveCatalogItem } from "@/lib/actions/catalog";
import { deleteContentItem, moveContentItem, publishContentItem, saveContentItem } from "@/lib/actions/content";
import { CATALOG_SECTIONS, type AdminRecord, type CatalogSection, type ContentSection, type LinkOption, type SectionConfig } from "@/types/admin";
import { SectionScreen, type SectionStore } from "./SectionScreen";

const catalogStore = (section: CatalogSection): SectionStore => ({
  save: (id, values) => saveCatalogItem(section, id, values),
  remove: (id) => deleteCatalogItem(section, id),
  publish: (id, publish) => publishCatalogItem(section, id, publish),
  move: (id, step) => moveCatalogItem(section, id, step),
});

const contentStore = (section: ContentSection): SectionStore => ({
  save: (id, values) => saveContentItem(section, id, values),
  remove: (id) => deleteContentItem(section, id),
  publish: (id, publish) => publishContentItem(section, id, publish),
  move: (id, step) => moveContentItem(section, id, step),
});

interface SavedSectionProps {
  section: CatalogSection | ContentSection;
  config: SectionConfig;
  records: AdminRecord[];
  links?: LinkOption[];
}

/** Connects a section to its Server Actions. After a change the server sends the new list. */
export function SavedSection({ section, ...rest }: SavedSectionProps) {
  const isCatalog = (name: typeof section): name is CatalogSection => CATALOG_SECTIONS.some((item) => item === name);
  return <SectionScreen {...rest} store={isCatalog(section) ? catalogStore(section) : contentStore(section)} />;
}
