import { MongoClient, type Db, type Document } from "mongodb";

/**
 * Connection pool for this shop.
 *
 * Assumption: Next.js on serverless isolates (or `next dev`), read-heavy catalog
 * lookups that finish well under 100ms, and modest concurrency per isolate.
 * Each isolate keeps its own pool, so the ceiling stays small.
 *
 * - maxPoolSize 5: short OLTP reads plus a little headroom for a burst
 * - minPoolSize 0: do not hold idle sockets on a cold isolate
 * - maxIdleTimeMS 20s: release unused connections between requests
 * - serverSelectionTimeoutMS 5s: fail a down cluster quickly and fall back to seed data
 *
 * If you run one long-lived Node process with many simultaneous shoppers,
 * raise maxPoolSize toward 50 and set minPoolSize around 10.
 */
const options = {
  maxPoolSize: 5,
  minPoolSize: 0,
  maxIdleTimeMS: 20_000,
  serverSelectionTimeoutMS: 5_000,
};

const globalForMongo = globalThis as typeof globalThis & {
  _myPersonalOrganizerClientPromise?: Promise<MongoClient>;
};

const numberType = ["int", "long", "double", "number"] as const;

const productValidator: Document = {
  $jsonSchema: {
    bsonType: "object",
    required: [
      "slug",
      "title",
      "summary",
      "price",
      "categorySlug",
      "subcategorySlug",
      "modelSlugs",
      "stock",
      "pricingTiers",
      "specs",
      "images",
      "featured",
    ],
    additionalProperties: false,
    properties: {
      _id: {},
      slug: { bsonType: "string" },
      title: { bsonType: "string" },
      summary: { bsonType: "string" },
      price: { bsonType: [...numberType] },
      categorySlug: { bsonType: "string" },
      subcategorySlug: { bsonType: "string" },
      modelSlugs: {
        bsonType: "array",
        minItems: 1,
        maxItems: 8,
        items: { bsonType: "string" },
      },
      stock: { bsonType: [...numberType] },
      pricingTiers: {
        bsonType: "array",
        minItems: 1,
        maxItems: 6,
        items: {
          bsonType: "object",
          required: ["label", "minQty", "price"],
          additionalProperties: false,
          properties: {
            label: { bsonType: "string" },
            minQty: { bsonType: [...numberType] },
            price: { bsonType: [...numberType] },
          },
        },
      },
      specs: {
        bsonType: "array",
        maxItems: 12,
        items: {
          bsonType: "object",
          required: ["label", "value"],
          additionalProperties: false,
          properties: {
            label: { bsonType: "string" },
            value: { bsonType: "string" },
          },
        },
      },
      images: {
        bsonType: "array",
        minItems: 1,
        maxItems: 8,
        items: {
          bsonType: "object",
          required: ["id", "group", "label", "caption"],
          additionalProperties: false,
          properties: {
            id: { bsonType: "string" },
            group: { enum: ["Angles", "Details", "Schematics"] },
            label: { bsonType: "string" },
            caption: { bsonType: "string" },
          },
        },
      },
      featured: { bsonType: "bool" },
    },
  },
};

const categoryValidator: Document = {
  $jsonSchema: {
    bsonType: "object",
    required: ["slug", "name", "blurb", "order", "subcategories", "featured"],
    additionalProperties: false,
    properties: {
      _id: {},
      slug: { bsonType: "string" },
      name: { bsonType: "string" },
      blurb: { bsonType: "string" },
      order: { bsonType: [...numberType] },
      subcategories: {
        bsonType: "array",
        maxItems: 12,
        items: {
          bsonType: "object",
          required: ["slug", "name", "description"],
          additionalProperties: false,
          properties: {
            slug: { bsonType: "string" },
            name: { bsonType: "string" },
            description: { bsonType: "string" },
          },
        },
      },
      featured: {
        bsonType: "object",
        required: ["kicker", "title", "productSlug"],
        additionalProperties: false,
        properties: {
          kicker: { bsonType: "string" },
          title: { bsonType: "string" },
          productSlug: { bsonType: "string" },
        },
      },
    },
  },
};

const modelValidator: Document = {
  $jsonSchema: {
    bsonType: "object",
    required: ["slug", "name", "kind", "blurb", "order"],
    additionalProperties: false,
    properties: {
      _id: {},
      slug: { bsonType: "string" },
      name: { bsonType: "string" },
      kind: { bsonType: "string" },
      blurb: { bsonType: "string" },
      order: { bsonType: [...numberType] },
    },
  },
};

const userValidator: Document = {
  $jsonSchema: {
    bsonType: "object",
    required: ["clerkUserId", "cart"],
    additionalProperties: false,
    properties: {
      _id: {},
      clerkUserId: { bsonType: "string" },
      email: { bsonType: ["string", "null"] },
      updatedAt: { bsonType: "date" },
      cart: {
        bsonType: "object",
        required: ["items", "updatedAt"],
        additionalProperties: false,
        properties: {
          updatedAt: { bsonType: "date" },
          items: {
            bsonType: "array",
            maxItems: 40,
            items: {
              bsonType: "object",
              required: ["slug", "qty"],
              additionalProperties: false,
              properties: {
                slug: { bsonType: "string" },
                qty: { bsonType: [...numberType] },
              },
            },
          },
        },
      },
    },
  },
};

const orderValidator: Document = {
  $jsonSchema: {
    bsonType: "object",
    required: ["userId", "email", "items", "total", "status", "createdAt"],
    additionalProperties: false,
    properties: {
      _id: {},
      userId: { bsonType: "string" },
      email: { bsonType: ["string", "null"] },
      total: { bsonType: [...numberType] },
      status: { enum: ["placed"] },
      createdAt: { bsonType: "date" },
      items: {
        bsonType: "array",
        minItems: 1,
        maxItems: 40,
        items: {
          bsonType: "object",
          required: ["slug", "title", "unitPrice", "qty", "lineTotal"],
          additionalProperties: false,
          properties: {
            slug: { bsonType: "string" },
            title: { bsonType: "string" },
            unitPrice: { bsonType: [...numberType] },
            qty: { bsonType: [...numberType] },
            lineTotal: { bsonType: [...numberType] },
          },
        },
      },
    },
  },
};

const skillValidator: Document = {
  $jsonSchema: {
    bsonType: "object",
    required: ["slug", "name", "category", "description", "deleted", "updatedAt"],
    additionalProperties: false,
    properties: {
      _id: {},
      slug: { bsonType: "string" },
      name: { bsonType: "string" },
      category: { bsonType: "string" },
      description: { bsonType: "string" },
      deleted: { bsonType: "bool" },
      updatedAt: { bsonType: "date" },
    },
  },
};

const organizerPageValidator: Document = {
  $jsonSchema: {
    bsonType: "object",
    required: [
      "slug",
      "title",
      "pageTitle",
      "clientPrompt",
      "detail",
      "description",
      "categorySlug",
      "order",
    ],
    additionalProperties: false,
    properties: {
      _id: {},
      slug: { bsonType: "string" },
      title: { bsonType: "string" },
      pageTitle: { bsonType: "string" },
      clientPrompt: { bsonType: "string" },
      detail: { bsonType: "string" },
      description: { bsonType: "string" },
      categorySlug: { bsonType: "string" },
      order: { bsonType: [...numberType] },
    },
  },
};

const appointmentValidator: Document = {
  $jsonSchema: {
    bsonType: "object",
    required: ["id", "calendar", "title", "description", "date", "startAt", "endAt"],
    additionalProperties: false,
    properties: {
      _id: {},
      id: { bsonType: "string" },
      calendar: { enum: ["home", "business"] },
      title: { bsonType: "string" },
      description: { bsonType: "string" },
      date: { bsonType: "string" },
      startAt: { bsonType: "string" },
      endAt: { bsonType: "string" },
      url: { bsonType: ["string", "null"] },
      relatedPageSlug: { bsonType: ["string", "null"] },
    },
  },
};

const pageRelatedNoteValidator: Document = {
  $jsonSchema: {
    bsonType: "object",
    required: ["pageSlug", "body", "updatedAt"],
    additionalProperties: false,
    properties: {
      _id: {},
      pageSlug: { bsonType: "string" },
      body: { bsonType: "string" },
      updatedAt: { bsonType: "string" },
    },
  },
};

function isNamespaceExists(error: unknown) {
  return (
    typeof error === "object" &&
    error !== null &&
    "code" in error &&
    (error as { code?: number }).code === 48
  );
}

async function ensureCollection(
  db: Db,
  name: string,
  validator: Document,
) {
  try {
    await db.createCollection(name, {
      validator,
      validationLevel: "strict",
      validationAction: "error",
    });
  } catch (error) {
    if (!isNamespaceExists(error)) throw error;
    await db
      .command({
        collMod: name,
        validator,
        validationLevel: "strict",
        validationAction: "error",
      })
      .catch(() => undefined);
  }
}

let indexesReady: Promise<void> | null = null;

async function ensureSchema(db: Db) {
  await ensureCollection(db, "products", productValidator);
  await ensureCollection(db, "categories", categoryValidator);
  await ensureCollection(db, "models", modelValidator);
  await ensureCollection(db, "users", userValidator);
  await ensureCollection(db, "orders", orderValidator);
  await ensureCollection(db, "skills", skillValidator);
  await ensureCollection(db, "organizerPages", organizerPageValidator);
  await ensureCollection(db, "appointments", appointmentValidator);
  await ensureCollection(db, "pageRelatedNotes", pageRelatedNoteValidator);

  await db.collection("products").createIndex({ slug: 1 }, { unique: true });
  await db
    .collection("products")
    .createIndex({ categorySlug: 1, subcategorySlug: 1 });
  await db.collection("products").createIndex({ modelSlugs: 1 });
  await db.collection("categories").createIndex({ slug: 1 }, { unique: true });
  await db.collection("models").createIndex({ slug: 1 }, { unique: true });
  await db.collection("users").createIndex({ clerkUserId: 1 }, { unique: true });
  await db.collection("orders").createIndex({ userId: 1, createdAt: -1 });
  await db.collection("skills").createIndex({ slug: 1 }, { unique: true });
  await db.collection("organizerPages").createIndex({ slug: 1 }, { unique: true });
  await db.collection("organizerPages").createIndex({ categorySlug: 1, order: 1 });
  await db.collection("appointments").createIndex({ id: 1 }, { unique: true });
  await db.collection("appointments").createIndex({ calendar: 1, startAt: 1 });
  await db.collection("appointments").createIndex({ calendar: 1, date: 1 });
  await db.collection("appointments").createIndex({ relatedPageSlug: 1 });
  await db.collection("pageRelatedNotes").createIndex({ pageSlug: 1 }, { unique: true });
}

export async function getDb(): Promise<Db | null> {
  const uri = process.env.MONGODB_URI;
  if (!uri) return null;

  if (!globalForMongo._myPersonalOrganizerClientPromise) {
    const client = new MongoClient(uri, options);
    globalForMongo._myPersonalOrganizerClientPromise = client.connect().catch((error: unknown) => {
      globalForMongo._myPersonalOrganizerClientPromise = undefined;
      throw error;
    });
  }

  const client = await globalForMongo._myPersonalOrganizerClientPromise;
  const db = client.db(process.env.MONGODB_DB ?? "my_personal_organizer");

  if (!indexesReady) {
    indexesReady = ensureSchema(db).catch((error: unknown) => {
      indexesReady = null;
      throw error;
    });
  }
  await indexesReady;
  return db;
}
