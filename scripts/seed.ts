import { readFileSync, existsSync } from "node:fs";

import { categories, models, products } from "../src/lib/catalog-data";
import { organizerPages, seedAppointments } from "../src/lib/organizer-pages";
import { getDb } from "../src/lib/mongodb";

function loadEnvFile(filename: string) {
  if (!existsSync(filename)) return;
  for (const line of readFileSync(filename, "utf8").split("\n")) {
    const match = line.match(/^([A-Z0-9_]+)=(.*)$/);
    if (!match || process.env[match[1]]) continue;
    process.env[match[1]] = match[2].replace(/^["']|["']$/g, "");
  }
}

async function main() {
  loadEnvFile(".env.local");
  loadEnvFile(".env");

  const db = await getDb();
  if (!db) {
    console.log("MONGODB_URI is not set. The shop is using the built-in seed catalog.");
    return;
  }

  await db.collection("categories").bulkWrite(
    categories.map((category) => ({
      updateOne: {
        filter: { slug: category.slug },
        update: { $set: category },
        upsert: true,
      },
    })),
  );
  await db.collection("models").bulkWrite(
    models.map((model) => ({
      updateOne: {
        filter: { slug: model.slug },
        update: { $set: model },
        upsert: true,
      },
    })),
  );
  await db.collection("products").bulkWrite(
    products.map((product) => ({
      updateOne: {
        filter: { slug: product.slug },
        update: { $set: product },
        upsert: true,
      },
    })),
  );
  await db.collection("organizerPages").bulkWrite(
    organizerPages.map((page) => ({
      updateOne: {
        filter: { slug: page.slug },
        update: { $set: page },
        upsert: true,
      },
    })),
  );
  await db.collection("appointments").bulkWrite(
    seedAppointments.map((appointment) => ({
      replaceOne: {
        filter: { id: appointment.id },
        replacement: appointment,
        upsert: true,
      },
    })),
  );

  console.log(
    `Seeded ${categories.length} categories, ${models.length} models, ${products.length} products, ${organizerPages.length} organizer pages, and ${seedAppointments.length} appointments.`,
  );
}

main()
  .then(() => process.exit(0))
  .catch((error: unknown) => {
    console.error(error);
    process.exit(1);
  });
