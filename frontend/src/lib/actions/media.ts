"use server";

import { z } from "zod";
import { AdminProblem } from "@backend/admin-problem";
import { addPicture, deletePicture, readMedia, setPictureAlt } from "@backend/media";
import { attemptChange, WRONG_DATA } from "@/lib/admin/attempt-change";
import { IMAGE_FORMATS, IMAGE_TYPES, MAX_BYTES, TOO_BIG, WRONG_TYPE } from "@/lib/admin/pictures";
import { deleteFile, findFile, signUpload } from "@/lib/cloudinary";
import { refreshContent } from "@/lib/data/refresh";
import { idSchema } from "@/lib/validation/catalog";
import type { ActionResult, MediaFile } from "@/types/admin";

const altSchema = z.string().trim().min(1, "Describe the picture in a few words.").max(200, "Use 200 characters or fewer.");
const uploadSchema = z.object({
  publicId: z.string().regex(/^virelto-[a-f\d-]{36}$/),
  name: z.string().trim().min(1).max(200),
});

function check<T>(schema: z.ZodType<T>, value: unknown): T {
  const checked = schema.safeParse(value);
  if (!checked.success) throw new AdminProblem(WRONG_DATA);
  return checked.data;
}

function checkAlt(alt: unknown) {
  const checked = altSchema.safeParse(alt);
  if (!checked.success) throw new AdminProblem(checked.error.issues[0].message, "alt");
  return checked.data;
}

/** Step 1 of an upload: permission to send one picture straight from the browser to Cloudinary. */
export async function startUpload(file: { type: string; size: number }) {
  let upload: ReturnType<typeof signUpload> | undefined;
  const result = await attemptChange(async () => {
    const { type, size } = check(z.object({ type: z.string(), size: z.number() }), file);
    if (!IMAGE_TYPES.includes(type)) throw new AdminProblem(WRONG_TYPE);
    if (size > MAX_BYTES) throw new AdminProblem(TOO_BIG);
    upload = signUpload();
  });
  return { result, upload };
}

/** Step 2: the picture is at Cloudinary, so it goes into the library. */
export async function finishUpload(upload: { publicId: string; name: string; alt: string }) {
  let src = "";
  const result = await attemptChange(async () => {
    const { publicId, name } = check(uploadSchema, upload);
    const alt = checkAlt(upload.alt);
    const file = await findFile(publicId);
    if (!file) throw new AdminProblem("The picture did not arrive at Cloudinary. Please try again.");
    if (!IMAGE_FORMATS.includes(file.format) || file.bytes > MAX_BYTES || !file.src.startsWith("https://res.cloudinary.com/")) {
      await deleteFile(publicId);
      throw new AdminProblem(file.bytes > MAX_BYTES ? TOO_BIG : WRONG_TYPE);
    }
    await addPicture({ publicId, name, alt, src: file.src, bytes: file.bytes });
    src = file.src;
    refreshContent("media");
  });
  return { result, src };
}

export async function savePictureAlt(id: string, alt: string): Promise<ActionResult> {
  return attemptChange(async () => {
    await setPictureAlt(check(idSchema, id), checkAlt(alt));
    refreshContent("media");
  });
}

export async function removePicture(id: string): Promise<ActionResult> {
  return attemptChange(async () => {
    await deletePicture(check(idSchema, id), deleteFile);
    refreshContent("media", "team", "testimonials", "integrations", "blog", "settings");
  });
}

/** The library for the window where the admin chooses a picture. */
export async function listPictures() {
  let files: MediaFile[] = [];
  const result = await attemptChange(async () => {
    files = await readMedia();
  });
  return { result, files };
}
