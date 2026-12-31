/** What the admin may upload. SVG is left out, because an SVG file can contain code. */
export const IMAGE_TYPES = ["image/jpeg", "image/png", "image/webp"];
/** The same three, by the names that Cloudinary uses. */
export const IMAGE_FORMATS = ["jpg", "png", "webp"];
export const MAX_BYTES = 10 * 1024 * 1024;

export const WRONG_TYPE = "Choose a JPG, PNG or WebP picture.";
export const TOO_BIG = "This picture is larger than 10 MB. Choose a smaller one.";

export const fileSize = (bytes: number) =>
  bytes < 1024 * 1024 ? `${Math.max(1, Math.round(bytes / 1024))} KB` : `${(bytes / 1024 / 1024).toFixed(1)} MB`;
