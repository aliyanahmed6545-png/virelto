import { Schema } from "@/lib/mongoose";
import type { SiteSettings, StoredTexts } from "@/types/content";
import { defineModel, optionalText, requiredText, withDates } from "./shared";

interface WebsiteSettingsFields extends SiteSettings {
  _id: string;
  /** Only the texts that the admin has saved. The others come from content/site-texts.ts. */
  texts?: StoredTexts;
}

/** The website has one settings document, and this is always its id. */
export const SETTINGS_ID = "site";

const schema = new Schema<WebsiteSettingsFields>(
  {
    _id: { type: String, default: SETTINGS_ID, enum: [SETTINGS_ID] },
    companyName: requiredText,
    logo: optionalText,
    footerText: optionalText,
    whatsapp: optionalText,
    phone: optionalText,
    email: optionalText,
    address: optionalText,
    social: [{ _id: false, name: requiredText, url: requiredText }],
    seoTitle: optionalText,
    seoDescription: optionalText,
    seoImage: optionalText,
    texts: Schema.Types.Mixed,
  },
  withDates,
);

export const WebsiteSettings = defineModel("WebsiteSettings", schema);
