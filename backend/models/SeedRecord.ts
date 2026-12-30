import { Schema } from "@/lib/mongoose";
import { defineModel, withDates } from "./shared";

/**
 * Remembers what the seed script has already copied, for example "Product:auto-dialer".
 * An item that was edited, renamed or deleted later is then never copied again.
 */
const schema = new Schema<{ _id: string }>({ _id: { type: String, required: true } }, withDates);

export const SeedRecord = defineModel("SeedRecord", schema);
