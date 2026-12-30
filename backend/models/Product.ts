import { Schema } from "@/lib/mongoose";
import type { Product as ProductFields } from "@/types/content";
import { catalogFields, defineModel, optionalText, withDates, type Publishable } from "./shared";

// 1. The schema: which fields a product has, and the rules for each one.
const schema = new Schema<ProductFields & Publishable>(
  {
    ...catalogFields,
    key: optionalText,
    goodFor: optionalText,
    usedIn: optionalText,
    useCases: [String],
    industries: [String],
  },
  withDates,
);

// 2. The index: lets MongoDB find published products in order without reading every product.
schema.index({ status: 1, order: 1 });

// 3. The model: the tool the code uses, for example Product.find() or Product.create().
//    "Product" is saved in the collection "products".
export const Product = defineModel("Product", schema);
