import type { SiteSettings, TextGroup } from "@/types/content";
import { AdminProblem } from "./admin-problem";
import { connectToDatabase } from "./connect";
import { SETTINGS_ID, WebsiteSettings } from "./models";

async function change(values: object) {
  await connectToDatabase();
  const { matchedCount } = await WebsiteSettings.updateOne({ _id: SETTINGS_ID }, { $set: values }, { runValidators: true });
  if (!matchedCount) throw new AdminProblem("The website settings are not in the database. Run: npm run db:seed");
}

/** Company name, contact details, social links, footer and search engine texts. */
export const saveSettings = (settings: SiteSettings) => change(settings);

/** The texts of one form, for example of the homepage. */
export const saveTexts = (group: TextGroup, texts: Record<string, string>) => change({ [`texts.${group}`]: texts });
