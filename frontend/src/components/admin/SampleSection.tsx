"use client";

import { useState } from "react";
import type { AdminRecord, SectionConfig } from "@/types/admin";
import { SectionScreen } from "./SectionScreen";

/** A section that is not connected yet: changes stay on the screen. Module B7 removes this file. */
export function SampleSection({ config, records }: { config: SectionConfig; records: AdminRecord[] }) {
  const [rows, setRows] = useState(records);
  const [created, setCreated] = useState(0);
  return (
    <SectionScreen
      config={config}
      records={rows}
      store={{
        save: async (id, values) => {
          if (id) {
            setRows(rows.map((row) => (row.id === id ? { ...row, values } : row)));
          } else {
            setRows([...rows, { id: `new-${created + 1}`, values }]);
            setCreated(created + 1);
          }
          return { ok: true };
        },
        remove: async (id) => {
          setRows(rows.filter((row) => row.id !== id));
          return { ok: true };
        },
      }}
    />
  );
}
