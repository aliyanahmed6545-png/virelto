import { finishUpload, startUpload } from "@/lib/actions/media";
import type { ActionResult } from "@/types/admin";

const NOT_SENT = "The picture was not uploaded. Check your internet connection and try again.";

/** Sends one picture straight to Cloudinary, with permission from our server, and adds it to the library. */
export async function uploadPicture(file: File, alt: string): Promise<{ result: ActionResult; src: string }> {
  const { result, upload } = await startUpload({ type: file.type, size: file.size });
  if (!result.ok || !upload) return { result, src: "" };

  const form = new FormData();
  for (const [name, value] of Object.entries(upload.fields)) form.append(name, value);
  form.append("file", file);
  const answer = await fetch(upload.url, { method: "POST", body: form }).catch(() => null);
  if (!answer) return { result: { ok: false, message: NOT_SENT }, src: "" };
  if (!answer.ok) {
    return { result: { ok: false, message: "Cloudinary did not accept this picture. Try another JPG, PNG or WebP file." }, src: "" };
  }
  return finishUpload({ publicId: upload.publicId, name: file.name, alt });
}
