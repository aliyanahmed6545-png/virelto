"use client";

import { Upload } from "lucide-react";
import Image from "next/image";
import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { EmptyState } from "@/components/ui/EmptyState";
import { Field, Input } from "@/components/ui/Fields";
import type { MediaFile } from "@/types/admin";
import { ActionButton } from "./ActionButton";
import { ConfirmDialog } from "./ConfirmDialog";
import { useToast } from "./Toast";

/** The picture library. Uploading starts in B7, when Cloudinary is connected. */
export function MediaScreen({ files }: { files: MediaFile[] }) {
  const toast = useToast();
  const [items, setItems] = useState(files);
  const [deleting, setDeleting] = useState<MediaFile | null>(null);

  return (
    <>
      <div className="mb-2 flex flex-wrap items-center justify-between gap-4">
        <h1 className="text-[clamp(28px,3vw,36px)]">Media</h1>
        <Button variant="blue" disabled aria-describedby="upload-note">
          <Upload aria-hidden="true" /> Upload picture
        </Button>
      </div>
      <p id="upload-note" className="mb-6 text-muted">
        Uploading works after picture storage is connected (module B7).
      </p>
      {items.length === 0 ? (
        <EmptyState icon="media" title="No pictures yet" text="Uploaded pictures will be listed here." />
      ) : (
        <ul className="grid grid-cols-[repeat(auto-fill,minmax(min(270px,100%),1fr))] gap-4">
          {items.map((file) => (
            <li key={file.id} className="overflow-hidden rounded-card border border-line">
              <div className="relative h-[170px] bg-pale">
                <Image src={file.src} alt={file.alt} fill sizes="320px" className={file.src.endsWith(".svg") ? "object-contain p-6" : "object-cover"} />
              </div>
              <div className="grid gap-3 p-4">
                <div>
                  <h2 className="text-base tracking-normal [overflow-wrap:anywhere]">{file.name}</h2>
                  <p className="text-sm text-muted">
                    {file.size}, used on: {file.usedOn}
                  </p>
                </div>
                <Field id={`alt-${file.id}`} label="Description for screen readers">
                  <Input
                    id={`alt-${file.id}`}
                    value={file.alt}
                    onChange={(event) => setItems(items.map((item) => (item.id === file.id ? { ...item, alt: event.target.value } : item)))}
                  />
                </Field>
                <ActionButton danger aria-label={`Delete ${file.name}`} className="justify-self-start" onClick={() => setDeleting(file)}>
                  Delete
                </ActionButton>
              </div>
            </li>
          ))}
        </ul>
      )}
      {deleting && (
        <ConfirmDialog
          title="Delete this picture?"
          text={`${deleting.name} is used on: ${deleting.usedOn}. This is sample data, so it comes back when you reload the page.`}
          confirmLabel="Delete"
          onCancel={() => setDeleting(null)}
          onConfirm={() => {
            setItems(items.filter((item) => item.id !== deleting.id));
            setDeleting(null);
            toast("Picture removed from this screen.");
          }}
        />
      )}
    </>
  );
}
