"use client";

import { X } from "lucide-react";
import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { listPictures } from "@/lib/actions/media";
import type { MediaFile } from "@/types/admin";
import { UploadForm } from "./UploadForm";

interface PicturePickerProps {
  onChoose: (src: string) => void;
  onClose: () => void;
}

/** A window with the picture library. Show it only while the admin is choosing. */
export function PicturePicker({ onChoose, onClose }: PicturePickerProps) {
  const ref = useRef<HTMLDialogElement>(null);
  const [files, setFiles] = useState<MediaFile[] | null>(null);
  const [problem, setProblem] = useState("");

  const load = useCallback(async () => {
    try {
      const { result, files: found } = await listPictures();
      if (result.ok) setFiles(found);
      else setProblem(result.message);
    } catch {
      setProblem("The library did not load. Close this window and try again.");
    }
  }, []);

  useEffect(() => {
    const dialog = ref.current;
    dialog?.showModal();
    // eslint-disable-next-line react-hooks/set-state-in-effect -- the state changes only after the answer
    void load();
    return () => dialog?.close();
  }, [load]);

  return (
    <dialog
      ref={ref}
      aria-labelledby="picker-title"
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      className="m-auto max-h-[calc(100dvh-32px)] w-[min(860px,calc(100vw-24px))] rounded-panel p-[clamp(16px,3vw,28px)] text-ink shadow-panel backdrop:bg-navy/60"
    >
      <div className="mb-4 flex items-center justify-between gap-4">
        <h2 id="picker-title" className="text-2xl">Choose a picture</h2>
        <button type="button" aria-label="Close" onClick={onClose} className="grid size-11 place-items-center rounded-[10px] hover:bg-pale">
          <X aria-hidden="true" className="size-5" />
        </button>
      </div>
      <UploadForm onDone={onChoose} />
      <h3 className="mb-3 mt-6">Pictures in the library</h3>
      {problem ? (
        <p role="alert" className="font-semibold text-bad">{problem}</p>
      ) : !files ? (
        <p className="text-muted">Loading...</p>
      ) : files.length === 0 ? (
        <p className="text-muted">There are no pictures yet. Upload the first one above.</p>
      ) : (
        <ul className="grid grid-cols-[repeat(auto-fill,minmax(130px,1fr))] gap-3">
          {files.map((file) => (
            <li key={file.id}>
              <button
                type="button"
                onClick={() => onChoose(file.src)}
                className="block w-full overflow-hidden rounded-card border-2 border-line text-left hover:border-blue"
              >
                <span className="relative block h-[100px] bg-pale">
                  <Image src={file.src} alt={file.alt} fill sizes="200px" className="object-contain" />
                </span>
                <span className="block truncate px-2.5 py-2 text-sm">{file.name}</span>
              </button>
            </li>
          ))}
        </ul>
      )}
    </dialog>
  );
}
