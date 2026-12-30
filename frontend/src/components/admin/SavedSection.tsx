"use client";

import { deleteCatalogItem, moveCatalogItem, publishCatalogItem, saveCatalogItem } from "@/lib/actions/catalog";
import type { AdminRecord, CatalogSection, LinkOption, SectionConfig } from "@/types/admin";
import { SectionScreen } from "./SectionScreen";

interface SavedSectionProps {
  section: CatalogSection;
  config: SectionConfig;
  records: AdminRecord[];
  links: LinkOption[];
}

/** A section whose changes are saved in the database. After a change the server sends the new list. */
export function SavedSection({ section, ...rest }: SavedSectionProps) {
  return (
    <SectionScreen
      {...rest}
      store={{
        save: (id, values) => saveCatalogItem(section, id, values),
        remove: (id) => deleteCatalogItem(section, id),
        publish: (id, publish) => publishCatalogItem(section, id, publish),
        move: (id, step) => moveCatalogItem(section, id, step),
      }}
    />
  );
}
