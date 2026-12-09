import type { WithId } from "mongodb";
import { io } from "next/cache";

import {
  categories as seedCategories,
  modelBySlug,
  models as seedModels,
  productBySlug,
  products as seedProducts,
} from "@/lib/catalog-data";
import {
  organizerPageBySlug,
  organizerPages as seedOrganizerPages,
  seedAppointments,
} from "@/lib/organizer-pages";
import { getDb } from "@/lib/mongodb";
import type {
  Appointment,
  CalendarType,
  CartLine,
  CatalogFilter,
  Category,
  DataSource,
  Order,
  OrderLine,
  OrganizerPage,
  PageRelatedNote,
  Product,
  VehicleModel,
} from "@/lib/types";

type MemoryUser = {
  clerkUserId: string;
  email: string | null;
  cart: { items: CartLine[]; updatedAt: Date };
};

type MemoryOrder = Order & { createdAtDate: Date };

const memory = globalThis as typeof globalThis & {
  _myPersonalOrganizerUsers?: Map<string, MemoryUser>;
  _myPersonalOrganizerOrders?: MemoryOrder[];
  _myPersonalOrganizerAppointments?: Appointment[];
  _myPersonalOrganizerPageNotes?: Map<string, PageRelatedNote>;
};

function usersMemory() {
  memory._myPersonalOrganizerUsers ??= new Map();
  return memory._myPersonalOrganizerUsers;
}

function ordersMemory() {
  memory._myPersonalOrganizerOrders ??= [];
  return memory._myPersonalOrganizerOrders;
}

function appointmentsMemory() {
  memory._myPersonalOrganizerAppointments ??= seedAppointments.map((item) => ({
    ...item,
  }));
  return memory._myPersonalOrganizerAppointments;
}

function pageNotesMemory() {
  memory._myPersonalOrganizerPageNotes ??= new Map();
  return memory._myPersonalOrganizerPageNotes;
}

let warned = false;

function warnFallback(error: unknown) {
  if (warned) return;
  warned = true;
  console.error("MongoDB unavailable. Serving the seed catalog.", error);
}

async function database() {
  await io();
  try {
    return await getDb();
  } catch (error) {
    warnFallback(error);
    return null;
  }
}

function selectProducts(filter: CatalogFilter) {
  return seedProducts.filter((product) => {
    if (filter.category && product.categorySlug !== filter.category) return false;
    if (filter.subcategory && product.subcategorySlug !== filter.subcategory) {
      return false;
    }
    if (filter.model && !product.modelSlugs.includes(filter.model)) return false;
    return true;
  });
}

function productQuery(filter: CatalogFilter) {
  const query: Record<string, string> = {};
  if (filter.category) query.categorySlug = filter.category;
  if (filter.subcategory) query.subcategorySlug = filter.subcategory;
  if (filter.model) query.modelSlugs = filter.model;
  return query;
}

function asProduct(doc: WithId<Product> | Product): Product {
  return {
    slug: doc.slug,
    title: doc.title,
    summary: doc.summary,
    price: doc.price,
    categorySlug: doc.categorySlug,
    subcategorySlug: doc.subcategorySlug,
    modelSlugs: doc.modelSlugs,
    stock: doc.stock,
    pricingTiers: doc.pricingTiers,
    specs: doc.specs,
    images: doc.images,
    featured: doc.featured,
  };
}

function asCategory(doc: Category): Category {
  return {
    slug: doc.slug,
    name: doc.name,
    blurb: doc.blurb,
    order: doc.order,
    subcategories: doc.subcategories,
    featured: doc.featured,
  };
}

function asModel(doc: VehicleModel): VehicleModel {
  return {
    slug: doc.slug,
    name: doc.name,
    kind: doc.kind,
    blurb: doc.blurb,
    order: doc.order,
  };
}

export async function getDataSource(): Promise<DataSource> {
  const db = await database();
  return db ? "mongodb" : "seed";
}

export async function getCategories(): Promise<Category[]> {
  const db = await database();
  if (!db) return seedCategories;
  const docs = await db
    .collection<Category>("categories")
    .find({})
    .sort({ order: 1 })
    .limit(24)
    .toArray();
  return docs.length > 0 ? docs.map(asCategory) : seedCategories;
}

export async function getModels(): Promise<VehicleModel[]> {
  const db = await database();
  if (!db) return seedModels;
  const docs = await db
    .collection<VehicleModel>("models")
    .find({})
    .sort({ order: 1 })
    .limit(12)
    .toArray();
  return docs.length > 0 ? docs.map(asModel) : seedModels;
}

export async function getProducts(filter: CatalogFilter = {}): Promise<Product[]> {
  const db = await database();
  if (!db) return selectProducts(filter);
  const marker = await db.collection("products").findOne({}, { projection: { _id: 1 } });
  if (!marker) return selectProducts(filter);
  const docs = await db
    .collection<Product>("products")
    .find(productQuery(filter))
    .sort({ title: 1 })
    .limit(48)
    .toArray();
  return docs.map(asProduct);
}

export async function getAllProducts(): Promise<Product[]> {
  const db = await database();
  if (!db) return seedProducts;
  const marker = await db.collection("products").findOne({}, { projection: { _id: 1 } });
  if (!marker) return seedProducts;

  const docs = await db
    .collection<Product>("products")
    .find({})
    .sort({ title: 1 })
    .limit(50_000)
    .toArray();
  return docs.map(asProduct);
}

export async function getProduct(slug: string): Promise<Product | null> {
  const db = await database();
  if (!db) return productBySlug(slug) ?? null;
  const doc = await db.collection<Product>("products").findOne({ slug });
  if (doc) return asProduct(doc);
  const marker = await db.collection("products").findOne({}, { projection: { _id: 1 } });
  if (!marker) return productBySlug(slug) ?? null;
  return null;
}

export async function getFeaturedProducts(): Promise<Product[]> {
  const products = await getProducts();
  const featured = products.filter((product) => product.featured);
  return (featured.length > 0 ? featured : products).slice(0, 4);
}

function asOrganizerPage(doc: OrganizerPage): OrganizerPage {
  return {
    slug: doc.slug,
    title: doc.title,
    pageTitle: doc.pageTitle,
    clientPrompt: doc.clientPrompt,
    detail: doc.detail,
    description: doc.description,
    categorySlug: doc.categorySlug,
    order: doc.order,
  };
}

function asAppointment(doc: Appointment & { notes?: string }): Appointment {
  const start = new Date(doc.startAt);
  const date =
    doc.date ||
    `${start.getFullYear()}-${String(start.getMonth() + 1).padStart(2, "0")}-${String(start.getDate()).padStart(2, "0")}`;
  return {
    id: doc.id,
    calendar: doc.calendar,
    title: doc.title,
    description: doc.description || doc.notes || "",
    date,
    startAt: doc.startAt,
    endAt: doc.endAt,
    url: doc.url || undefined,
    relatedPageSlug: doc.relatedPageSlug,
  };
}

export function buildAppointment(input: {
  id?: string;
  calendar: CalendarType;
  title: string;
  description: string;
  date: string;
  url?: string;
  relatedPageSlug?: string;
}): Appointment {
  const [year, month, day] = input.date.split("-").map(Number);
  const start = new Date(year, month - 1, day, 9, 0);
  const end = new Date(year, month - 1, day, 10, 0);
  return {
    id: input.id ?? `appt-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
    calendar: input.calendar,
    title: input.title.trim(),
    description: input.description.trim(),
    date: input.date,
    startAt: start.toISOString(),
    endAt: end.toISOString(),
    url: input.url || undefined,
    relatedPageSlug: input.relatedPageSlug || undefined,
  };
}

export async function getOrganizerPages(): Promise<OrganizerPage[]> {
  const db = await database();
  if (!db) return seedOrganizerPages;
  const docs = await db
    .collection<OrganizerPage>("organizerPages")
    .find({})
    .sort({ order: 1 })
    .limit(200)
    .toArray();
  return docs.length > 0 ? docs.map(asOrganizerPage) : seedOrganizerPages;
}

export async function getOrganizerPage(slug: string): Promise<OrganizerPage | null> {
  const db = await database();
  if (!db) return organizerPageBySlug(slug) ?? null;
  const doc = await db.collection<OrganizerPage>("organizerPages").findOne({ slug });
  if (doc) return asOrganizerPage(doc);
  const marker = await db
    .collection("organizerPages")
    .findOne({}, { projection: { _id: 1 } });
  if (!marker) return organizerPageBySlug(slug) ?? null;
  return null;
}

export async function getAppointments(
  calendar: CalendarType,
): Promise<Appointment[]> {
  const db = await database();
  if (!db) {
    return appointmentsMemory()
      .filter((item) => item.calendar === calendar)
      .map(asAppointment)
      .sort((a, b) => a.startAt.localeCompare(b.startAt));
  }
  const docs = await db
    .collection<Appointment>("appointments")
    .find({ calendar })
    .sort({ startAt: 1 })
    .limit(500)
    .toArray();
  if (docs.length > 0) return docs.map(asAppointment);
  return seedAppointments
    .filter((item) => item.calendar === calendar)
    .map(asAppointment);
}

export async function saveAppointment(appointment: Appointment): Promise<Appointment> {
  const next = asAppointment(appointment);
  const db = await database();
  if (!db) {
    const list = appointmentsMemory();
    const index = list.findIndex((item) => item.id === next.id);
    if (index >= 0) list[index] = next;
    else list.push(next);
    return next;
  }
  await db.collection("appointments").updateOne(
    { id: next.id },
    { $set: next },
    { upsert: true },
  );
  return next;
}

export async function deleteAppointment(id: string): Promise<void> {
  const db = await database();
  if (!db) {
    const list = appointmentsMemory();
    const index = list.findIndex((item) => item.id === id);
    if (index >= 0) list.splice(index, 1);
    return;
  }
  await db.collection("appointments").deleteOne({ id });
}

export async function getPageRelatedNote(
  pageSlug: string,
): Promise<PageRelatedNote | null> {
  const db = await database();
  if (!db) return pageNotesMemory().get(pageSlug) ?? null;
  const doc = await db.collection<PageRelatedNote>("pageRelatedNotes").findOne({
    pageSlug,
  });
  if (!doc) return pageNotesMemory().get(pageSlug) ?? null;
  return {
    pageSlug: doc.pageSlug,
    body: doc.body,
    updatedAt: doc.updatedAt,
  };
}

export async function savePageRelatedNote(
  pageSlug: string,
  body: string,
): Promise<PageRelatedNote> {
  const note: PageRelatedNote = {
    pageSlug,
    body: body.slice(0, 20_000),
    updatedAt: new Date().toISOString(),
  };
  const db = await database();
  if (!db) {
    pageNotesMemory().set(pageSlug, note);
    return note;
  }
  await db.collection("pageRelatedNotes").updateOne(
    { pageSlug },
    { $set: note },
    { upsert: true },
  );
  return note;
}

function cleanLines(lines: CartLine[]): CartLine[] {
  const merged = new Map<string, number>();
  for (const line of lines) {
    if (!line.slug || !Number.isInteger(line.qty)) continue;
    const qty = Math.min(10, Math.max(1, line.qty));
    merged.set(line.slug, Math.min(10, (merged.get(line.slug) ?? 0) + qty));
  }
  return [...merged.entries()].map(([slug, qty]) => ({ slug, qty }));
}

export async function readCart(userId: string): Promise<CartLine[]> {
  const db = await database();
  if (!db) {
    return usersMemory().get(userId)?.cart.items ?? [];
  }
  const user = await db.collection("users").findOne({ clerkUserId: userId });
  const items = user && Array.isArray(user.cart?.items) ? user.cart.items : [];
  return cleanLines(
    items.map((item: { slug?: string; qty?: number }) => ({
      slug: String(item.slug ?? ""),
      qty: Number(item.qty ?? 0),
    })),
  );
}

export async function writeCart(
  userId: string,
  email: string | null,
  lines: CartLine[],
) {
  const items = cleanLines(lines);
  const cart = { items, updatedAt: new Date() };
  const db = await database();
  if (!db) {
    usersMemory().set(userId, {
      clerkUserId: userId,
      email,
      cart,
    });
    return items;
  }

  await db.collection("users").updateOne(
    { clerkUserId: userId },
    {
      $set: { email, cart, updatedAt: new Date() },
      $setOnInsert: { clerkUserId: userId },
    },
    { upsert: true },
  );
  return items;
}

export async function placeOrderForUser(
  userId: string,
  email: string | null,
  lines: CartLine[],
): Promise<Order> {
  const requested = cleanLines(lines);
  const items: OrderLine[] = [];

  for (const line of requested) {
    const product = await getProduct(line.slug);
    if (!product || product.stock <= 0) continue;
    const qty = Math.min(line.qty, product.stock, 10);
    items.push({
      slug: product.slug,
      title: product.title,
      unitPrice: product.price,
      qty,
      lineTotal: product.price * qty,
    });
  }

  if (items.length === 0) {
    throw new Error("Nothing in this cart is available to purchase");
  }

  const total = items.reduce((sum, item) => sum + item.lineTotal, 0);
  const createdAt = new Date();
  const db = await database();

  let id = "";
  if (!db) {
    id = `local-${ordersMemory().length + 1}`;
    ordersMemory().unshift({
      id,
      userId,
      email,
      items,
      total,
      status: "placed",
      createdAt: createdAt.toISOString(),
      createdAtDate: createdAt,
    });
    const existing = usersMemory().get(userId);
    usersMemory().set(userId, {
      clerkUserId: userId,
      email: email ?? existing?.email ?? null,
      cart: { items: [], updatedAt: createdAt },
    });
  } else {
    const inserted = await db.collection("orders").insertOne({
      userId,
      email,
      items,
      total,
      status: "placed",
      createdAt,
    });
    id = inserted.insertedId.toHexString();
    await db.collection("users").updateOne(
      { clerkUserId: userId },
      {
        $set: {
          email,
          updatedAt: createdAt,
          cart: { items: [], updatedAt: createdAt },
        },
        $setOnInsert: { clerkUserId: userId },
      },
      { upsert: true },
    );
  }

  return {
    id,
    userId,
    email,
    items,
    total,
    status: "placed",
    createdAt: createdAt.toISOString(),
  };
}

export async function listOrders(userId: string): Promise<Order[]> {
  const db = await database();
  if (!db) {
    return ordersMemory()
      .filter((order) => order.userId === userId)
      .slice(0, 30)
      .map((order) => ({
        id: order.id,
        userId: order.userId,
        email: order.email,
        items: order.items,
        total: order.total,
        status: order.status,
        createdAt: order.createdAt,
      }));
  }

  const docs = await db
    .collection("orders")
    .find({ userId })
    .sort({ createdAt: -1 })
    .limit(30)
    .toArray();

  return docs.map((doc) => ({
    id: doc._id.toHexString(),
    userId: String(doc.userId),
    email: typeof doc.email === "string" ? doc.email : null,
    items: Array.isArray(doc.items) ? (doc.items as OrderLine[]) : [],
    total: Number(doc.total ?? 0),
    status: "placed",
    createdAt:
      doc.createdAt instanceof Date
        ? doc.createdAt.toISOString()
        : new Date(0).toISOString(),
  }));
}

export function modelName(slug: string, models: VehicleModel[]) {
  return models.find((model) => model.slug === slug)?.name ?? modelBySlug(slug)?.name ?? slug;
}
