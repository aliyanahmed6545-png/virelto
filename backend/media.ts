import type { ClientSession } from "@/lib/mongoose";
import type { MediaFile } from "@/types/admin";
import { AdminProblem } from "./admin-problem";
import { connectToDatabase } from "./connect";
import { gone } from "./items";
import { Blog, Integration, Media, SETTINGS_ID, TeamMember, Testimonial, WebsiteSettings } from "./models";
import { together } from "./transaction";

// The picture library. The files are at Cloudinary, their details and descriptions are here.

/** For each picture address: where the website uses it. */
async function readUsage(): Promise<Map<string, string[]>> {
  const [team, testimonials, integrations, articles, settings] = await Promise.all([
    TeamMember.find({ photo: { $ne: "" } }).select("name photo").lean(),
    Testimonial.find({ photo: { $ne: "" } }).select("name photo").lean(),
    Integration.find({ logo: { $ne: "" } }).select("name logo").lean(),
    Blog.find({ cover: /^https:/ }).select("title cover").lean(),
    WebsiteSettings.findById(SETTINGS_ID).select("logo seoImage texts.home.heroImage").lean(),
  ]);
  const uses: [src: string | undefined, place: string][] = [
    ...team.map((item): [string, string] => [item.photo, `Team: ${item.name}`]),
    ...testimonials.map((item): [string, string] => [item.photo, `Testimonial: ${item.name}`]),
    ...integrations.map((item): [string, string] => [item.logo, `Integration: ${item.name}`]),
    ...articles.map((item): [string, string] => [item.cover, `Article: ${item.title}`]),
    [settings?.logo, "Company logo"],
    [settings?.seoImage, "Sharing picture"],
    [settings?.texts?.home?.heroImage, "Homepage picture"],
  ];
  const usage = new Map<string, string[]>();
  for (const [src, place] of uses) if (src) usage.set(src, [...(usage.get(src) ?? []), place]);
  return usage;
}

/** Newest first. */
export async function readMedia(): Promise<MediaFile[]> {
  await connectToDatabase();
  const [files, usage] = await Promise.all([Media.find().sort({ createdAt: -1 }).lean(), readUsage()]);
  return files.map(({ _id, name, src, alt, bytes }) => ({ id: String(_id), name, src, alt, bytes, usedOn: usage.get(src) ?? [] }));
}

export async function addPicture(picture: { name: string; src: string; alt: string; publicId: string; bytes: number }) {
  await connectToDatabase();
  await Media.create(picture);
}

export async function setPictureAlt(id: string, alt: string) {
  await connectToDatabase();
  const { matchedCount } = await Media.updateOne({ _id: id }, { $set: { alt } });
  if (!matchedCount) throw gone();
}

/** A form may only use pictures from the library, not an address from another website. */
export async function requirePicture(field: string, src: string) {
  await connectToDatabase();
  if (!(await Media.exists({ src }))) {
    throw new AdminProblem("This picture is no longer in the library. Choose another one.", field);
  }
}

/** Every place that used the picture goes back to its standard look. */
async function clearPicture(src: string, session: ClientSession) {
  await TeamMember.updateMany({ photo: src }, { $set: { photo: "" } }, { session });
  await Testimonial.updateMany({ photo: src }, { $set: { photo: "" } }, { session });
  await Integration.updateMany({ logo: src }, { $set: { logo: "" } }, { session });
  await Blog.updateMany({ cover: src }, { $set: { cover: "routes" } }, { session });
  for (const field of ["logo", "seoImage", "texts.home.heroImage"]) {
    await WebsiteSettings.updateOne({ _id: SETTINGS_ID, [field]: src }, { $set: { [field]: "" } }, { session });
  }
}

/** Deletes a picture and its file. When the file cannot be deleted, nothing changes at all. */
export async function deletePicture(id: string, deleteFile: (publicId: string) => Promise<void>) {
  await together(async (session) => {
    const picture = await Media.findByIdAndDelete(id, { session });
    if (!picture) throw gone();
    await clearPicture(picture.src, session);
    await deleteFile(picture.publicId);
  });
}
