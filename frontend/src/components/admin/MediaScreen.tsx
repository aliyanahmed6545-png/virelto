"use client";

import Image from "next/image";
import { useState } from "react";
import { EmptyState } from "@/components/ui/EmptyState";
import { Field, Input } from "@/components/ui/Fields";
import { removePicture, savePictureAlt } from "@/lib/actions/media";
import { fileSize } from "@/lib/admin/pictures";
import type { ActionResult, MediaFile } from "@/types/admin";
import { ActionButton } from "./ActionButton";
import { ConfirmDialog } from "./ConfirmDialog";
import { useToast } from "./Toast";
import { UploadForm } from "./UploadForm";
import { useChange } from "./use-change";

const inWords = new Intl.ListFormat("en-GB");

/** The picture library: upload, describe and delete. */
export function MediaScreen({ files, ready }: { files: MediaFile[]; ready: boolean }) {
  const toast = useToast();
  const [deleting, setDeleting] = useState<MediaFile | null>(null);
  const [busy, change] = useChange();

  const run = (work: () => Promise<ActionResult>, done: string) =>
    change(work, (result) => {
      setDeleting(null);
      toast(result.ok ? done : result.message, result.ok ? "good" : "bad");
    });

  return (
    <>
      <h1 className="mb-5 text-[clamp(28px,3vw,36px)]">Media</h1>
      {!ready && (
        <p className="mb-5 rounded-control bg-[#fff0e4] p-3.5 font-semibold text-navy">
          Uploading does not work yet. Fill in the three CLOUDINARY lines in .env.local, then start the website again.
        </p>
      )}
      <UploadForm onDone={() => toast("Picture added to the library.")} />
      <h2 className="mb-4 mt-8 text-xl tracking-normal">Library</h2>
      {files.length === 0 ? (
        <EmptyState icon="media" title="No pictures yet" text="Uploaded pictures will be listed here." />
      ) : (
        <ul className="grid grid-cols-[repeat(auto-fill,minmax(min(270px,100%),1fr))] gap-4">
          {files.map((file) => (
            <MediaCard key={file.id} file={file} busy={busy} onSave={(alt) => run(() => savePictureAlt(file.id, alt), "Description saved.")} onDelete={() => setDeleting(file)} />
          ))}
        </ul>
      )}
      {deleting && (
        <ConfirmDialog
          title="Delete this picture?"
          text={`"${deleting.name}" will be deleted from the library and from Cloudinary. You cannot undo this.`}
          warning={
            deleting.usedOn.length
              ? `The website uses it: ${inWords.format(deleting.usedOn)}. It disappears there too, and the standard look comes back.`
              : undefined
          }
          confirmLabel={busy ? "Deleting..." : "Delete"}
          busy={busy}
          onCancel={() => setDeleting(null)}
          onConfirm={() => run(() => removePicture(deleting.id), "Picture deleted.")}
        />
      )}
    </>
  );
}

interface MediaCardProps {
  file: MediaFile;
  busy: boolean;
  onSave: (alt: string) => void;
  onDelete: () => void;
}

function MediaCard({ file, busy, onSave, onDelete }: MediaCardProps) {
  const [alt, setAlt] = useState(file.alt);
  const id = `alt-${file.id}`;
  return (
    <li className="overflow-hidden rounded-card border border-line">
      <div className="relative h-[170px] bg-pale">
        <Image src={file.src} alt={file.alt} fill sizes="320px" className="object-contain" />
      </div>
      <div className="grid gap-3 p-4">
        <div>
          <h3 className="text-base [overflow-wrap:anywhere]">{file.name}</h3>
          <p className="text-sm text-muted">
            {fileSize(file.bytes)}. {file.usedOn.length ? `Used on: ${file.usedOn.join(", ")}` : "Not used yet"}
          </p>
        </div>
        <Field id={id} label="Description for screen readers">
          <Input id={id} value={alt} maxLength={200} aria-describedby={`${id}-error`} onChange={(event) => setAlt(event.target.value)} />
        </Field>
        <div className="flex justify-between">
          <ActionButton aria-label={`Save the description of ${file.name}`} disabled={busy || alt.trim() === file.alt || !alt.trim()} onClick={() => onSave(alt)}>
            Save description
          </ActionButton>
          <ActionButton danger aria-label={`Delete ${file.name}`} disabled={busy} onClick={onDelete}>
            Delete
          </ActionButton>
        </div>
      </div>
    </li>
  );
}
