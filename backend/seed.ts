// Copies the content files into the database. Run it inside frontend/ with: npm run db:seed
// It is safe to run again: it adds only what it has never added before.

import { createHash } from "node:crypto";
import mongoose from "@/lib/mongoose";
import { articles } from "@/content/articles";
import { partsToHtml } from "@/content/parts-to-html";
import { integrations, testimonials } from "@/content/company";
import { features } from "@/content/features";
import { industries } from "@/content/industries";
import { products } from "@/content/products";
import { services } from "@/content/services";
import { settings } from "@/content/settings";
import { solutions } from "@/content/solutions";
import { team } from "@/content/team";
import { connectToDatabase } from "./connect";
import { Blog, SeedRecord, SETTINGS_ID } from "./models";

type Item = { slug: string } | { id: string };

/** The same name always gives the same id, so an interrupted run cannot leave a double. */
function idFor(name: string) {
  return new mongoose.Types.ObjectId(createHash("sha256").update(name).digest("hex").slice(0, 24));
}

async function addOnce(modelName: string, key: string, id: unknown, values: object, done: Set<string>) {
  const name = `${modelName}:${key}`;
  if (done.has(name)) return false;
  const model = mongoose.model(modelName);
  const exists = await model.exists({ _id: id });
  if (!exists) await model.create({ ...values, _id: id });
  await SeedRecord.create({ _id: name });
  return !exists;
}

async function seedList(modelName: string, items: Item[], done: Set<string>) {
  const results = await Promise.all(
    items.map((item, i) => {
      const { id, ...values } = { id: "", ...item };
      const key = "slug" in item ? item.slug : id;
      // Examples start hidden, so a new database never shows them to visitors.
      const example = ("isSample" in item && item.isSample) || ("placeholder" in item && item.placeholder);
      return addOnce(modelName, key, idFor(`${modelName}:${key}`), { ...values, order: i + 1, status: example ? "Draft" : "Published" }, done);
    }),
  );
  report(modelName, results);
}

function report(name: string, results: boolean[]) {
  const added = results.filter(Boolean).length;
  console.log(`${name.padEnd(16)} ${String(added).padStart(3)} added ${String(results.length - added).padStart(4)} skipped`);
}

/** Before module B7 an article was a list of parts. Now it is one HTML text. */
async function updateOldArticles() {
  const old = await Blog.collection.find({ body: { $type: "array" } }).toArray();
  for (const article of old) {
    const body = partsToHtml(article.body);
    await Blog.collection.updateOne({ _id: article._id }, { $set: { body } });
  }
  if (old.length) console.log(`${old.length} articles changed to the new text format.\n`);
}

async function seed() {
  await connectToDatabase();
  console.log(`Connected to the database "${mongoose.connection.name}".\n`);

  // Makes every collection and index, also for the models that are still empty.
  for (const model of Object.values(mongoose.models)) {
    await model.createCollection();
    await model.createIndexes();
  }

  await updateOldArticles();

  const done = new Set((await SeedRecord.find().lean()).map((record) => record._id));

  await seedList("Product", products, done);
  await seedList("Feature", features, done);
  await seedList("Solution", solutions, done);
  await seedList("Service", services, done);
  await seedList("Industry", industries, done);
  await seedList("Integration", integrations, done);
  await seedList("Blog", articles, done);
  await seedList("Testimonial", testimonials, done);
  await seedList("TeamMember", team, done);

  const added = await addOnce("WebsiteSettings", SETTINGS_ID, SETTINGS_ID, settings, done);
  report("WebsiteSettings", [added]);
  console.log("\nDone.");
}

seed()
  .catch((error: unknown) => {
    console.error("\nThe seed stopped:", error instanceof Error ? error.message : error);
    process.exitCode = 1;
  })
  .finally(() => mongoose.disconnect());
