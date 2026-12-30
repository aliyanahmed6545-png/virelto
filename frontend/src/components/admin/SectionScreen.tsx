"use client";

import { Plus } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/Button";
import type { ActionResult, AdminRecord, LinkOption, SectionConfig } from "@/types/admin";
import { ConfirmDialog } from "./ConfirmDialog";
import { RecordForm } from "./RecordForm";
import { SectionTable, textOf } from "./SectionTable";
import { useToast } from "./Toast";

/** Where the changes go: to the database, or only to this screen while a section still shows samples. */
export interface SectionStore {
  save: (id: string | null, values: AdminRecord["values"]) => Promise<ActionResult>;
  remove: (id: string) => Promise<ActionResult>;
  publish?: (id: string, publish: boolean) => Promise<ActionResult>;
  move?: (id: string, step: -1 | 1) => Promise<ActionResult>;
}

interface SectionScreenProps {
  config: SectionConfig;
  records: AdminRecord[];
  links?: LinkOption[];
  store: SectionStore;
}

const NO_ANSWER = "The website did not answer. Check your internet connection and look whether the change was saved.";

/** "A", "A and B" or "A, B and C". */
const inWords = new Intl.ListFormat("en-GB");

/** The list and the form for products, features, articles and so on. */
export function SectionScreen({ config, records, links = [], store }: SectionScreenProps) {
  const toast = useToast();
  const [editing, setEditing] = useState<AdminRecord | "new" | null>(null);
  const [deleting, setDeleting] = useState<AdminRecord | null>(null);
  const [busy, setBusy] = useState(false);
  const { singular, nameField, saved } = config;
  const label = singular[0].toUpperCase() + singular.slice(1);

  /** Waits for the answer. A lost connection becomes a normal message. */
  const attempt = async (work: Promise<ActionResult>): Promise<ActionResult> => {
    setBusy(true);
    try {
      return await work;
    } catch {
      return { ok: false, message: NO_ANSWER };
    } finally {
      setBusy(false);
    }
  };

  const run = async (work: Promise<ActionResult>, done: string) => {
    const result = await attempt(work);
    toast(result.ok ? done : result.message, result.ok ? "good" : "bad");
  };

  if (editing) {
    const record = editing === "new" ? null : editing;
    return (
      <RecordForm
        config={config}
        record={record}
        links={links}
        takenSlugs={records.filter((row) => row !== editing).map((row) => textOf(row, "slug"))}
        nextOrder={records.length + 1}
        onCancel={() => setEditing(null)}
        onSave={async (values) => {
          const result = await attempt(store.save(record?.id ?? null, values));
          if (!result.ok) return result;
          setEditing(null);
          toast(
            !saved ? `${label} changed on this screen. Not saved to a database yet.`
            : values.publish === "Published" ? `${label} saved. The website shows it now.`
            : `${label} saved as a draft. Publish it to show it on the website.`,
          );
          return result;
        }}
      />
    );
  }

  const usedBy = deleting?.usedBy ?? [];

  return (
    <>
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <h1 className="text-[clamp(28px,3vw,36px)]">{config.title}</h1>
        <Button variant="blue" onClick={() => setEditing("new")}>
          <Plus aria-hidden="true" /> Add {singular}
        </Button>
      </div>
      <SectionTable
        config={config}
        rows={records}
        busy={busy}
        onEdit={setEditing}
        onDelete={setDeleting}
        onPublish={store.publish && ((row, publish) =>
          run(store.publish!(row.id, publish), `${textOf(row, nameField)} is ${publish ? "on the website now" : "hidden from the website now"}.`))}
        onMove={store.move && ((row, step) =>
          run(store.move!(row.id, step), `${textOf(row, nameField)} moved ${step < 0 ? "up" : "down"}.`))}
      />
      {deleting && (
        <ConfirmDialog
          title={`Delete this ${singular}?`}
          text={
            saved
              ? `"${textOf(deleting, nameField)}" and its page will be deleted. You cannot undo this. To hide it for a while, use Unpublish.`
              : `"${textOf(deleting, nameField)}" will be removed from this list. This is sample data, so it comes back when you reload the page.`
          }
          warning={usedBy.length ? `Linked from: ${inWords.format(usedBy)}. These links will be removed too.` : undefined}
          confirmLabel={busy ? "Deleting..." : "Delete"}
          busy={busy}
          onCancel={() => setDeleting(null)}
          onConfirm={async () => {
            await run(store.remove(deleting.id), saved ? `${label} deleted.` : `${label} removed from this screen.`);
            setDeleting(null);
          }}
        />
      )}
    </>
  );
}
