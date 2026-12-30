import { Schema } from "mongoose";
import type { SiteSettings } from "@/types/content";
import { defineModel, optionalText, requiredText, withDates } from "./shared";

interface WebsiteSettingsFields extends SiteSettings {
  _id: string;
  logo: string;
  seoTitle: string;
  seoDescription: string;
  about: {
    intro: string;
    mission: string;
    vision: string;
    values: { icon: string; title: string; text: string }[];
  };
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
    about: {
      intro: optionalText,
      mission: optionalText,
      vision: optionalText,
      values: [{ _id: false, icon: requiredText, title: requiredText, text: requiredText }],
    },
  },
  withDates,
);

export const WebsiteSettings = defineModel("WebsiteSettings", schema);
