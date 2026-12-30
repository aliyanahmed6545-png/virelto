import { Schema } from "@/lib/mongoose";
import { defineModel, optionalText, requiredText, withDates } from "./shared";

interface MediaFields {
  name: string;
  src: string;
  alt: string;
  /** The name of the file at Cloudinary, needed to delete it. */
  publicId: string;
  bytes: number;
}

/** Uploaded pictures. The files are at Cloudinary (B7), only their details are here. */
const schema = new Schema<MediaFields>(
  {
    name: requiredText,
    src: requiredText,
    alt: optionalText,
    publicId: { ...requiredText, unique: true },
    bytes: { type: Number, default: 0 },
  },
  withDates,
);
schema.index({ createdAt: -1 });

export const Media = defineModel("Media", schema);
