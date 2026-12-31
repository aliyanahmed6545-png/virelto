"use client";

import { Upload } from "lucide-react";
import { useId, useRef, useState } from "react";
import { Button } from "@/components/ui/Button";
import { Field, Input } from "@/components/ui/Fields";
import { IMAGE_TYPES, MAX_BYTES, TOO_BIG, WRONG_TYPE } from "@/lib/admin/pictures";
import type { ActionResult } from "@/types/admin";
import { uploadPicture } from "./upload-picture";
import { useChange } from "./use-change";

const checkFile = (file: File | null) =>
  !file ? "Choose a picture first." : !IMAGE_TYPES.includes(file.type) ? WRONG_TYPE : file.size > MAX_BYTES ? TOO_BIG : "";

/**
 * Uploads one picture with its description. It can stand inside another form,
 * so it is not a form itself and Enter must not save the form around it.
 */
export function UploadForm({ onDone }: { onDone: (src: string) => void }) {
  const id = useId();
  const fileRef = useRef<HTMLInputElement>(null);
  const [file, setFile] = useState<File | null>(null);
  const [alt, setAlt] = useState("");
  const [errors, setErrors] = useState({ file: "", alt: "" });
  const [problem, setProblem] = useState("");
  const [busy, change] = useChange();

  const upload = () => {
    if (busy) return;
    const found = { file: checkFile(file), alt: alt.trim() ? "" : "Describe the picture in a few words." };
    setErrors(found);
    setProblem("");
    if (!file || found.file || found.alt) return;
    let src = "";
    const work = async (): Promise<ActionResult> => {
      const uploaded = await uploadPicture(file, alt.trim());
      src = uploaded.src;
      return uploaded.result;
    };
    change(work, (result) => {
      if (!result.ok) return setProblem(result.message);
      setFile(null);
      setAlt("");
      if (fileRef.current) fileRef.current.value = "";
      onDone(src);
    });
  };

  return (
    <div
      role="group"
      aria-label="Upload a picture"
      className="grid items-start gap-4 rounded-card bg-pale p-4 min-[641px]:grid-cols-2"
      onKeyDown={(event) => {
        if (event.key !== "Enter" || !(event.target instanceof HTMLInputElement) || event.target.type === "file") return;
        event.preventDefault();
        upload();
      }}
    >
      <Field id={`${id}-file`} label="New picture" hint="JPG, PNG or WebP, up to 10 MB" error={errors.file}>
        <Input
          ref={fileRef}
          id={`${id}-file`}
          type="file"
          accept={IMAGE_TYPES.join(",")}
          aria-invalid={Boolean(errors.file)}
          aria-describedby={`${id}-file-error`}
          onChange={(event) => {
            const chosen = event.target.files?.[0] ?? null;
            setFile(chosen);
            setErrors({ ...errors, file: chosen ? checkFile(chosen) : "" });
          }}
        />
      </Field>
      <Field id={`${id}-alt`} label="What is in the picture?" hint="Read aloud to people who cannot see it" error={errors.alt}>
        <Input
          id={`${id}-alt`}
          value={alt}
          maxLength={200}
          aria-invalid={Boolean(errors.alt)}
          aria-describedby={`${id}-alt-error`}
          onChange={(event) => setAlt(event.target.value)}
        />
      </Field>
      <div className="col-span-full flex flex-wrap items-center gap-4">
        <Button variant="blue" onClick={upload} disabled={busy}>
          <Upload aria-hidden="true" /> {busy ? "Uploading..." : "Upload picture"}
        </Button>
        <p role="alert" className="flex-1 font-semibold text-bad">{problem}</p>
      </div>
    </div>
  );
}
