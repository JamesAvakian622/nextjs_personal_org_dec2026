export type ImageGroup = "Angles" | "Details" | "Schematics";

export type ProductImage = {
  id: string;
  group: ImageGroup;
  label: string;
  caption: string;
};

export type PricingTier = {
  label: string;
  minQty: number;
  price: number;
};

export type Spec = {
  label: string;
  value: string;
};

export type Product = {
  slug: string;
  title: string;
  summary: string;
  price: number;
  categorySlug: string;
  subcategorySlug: string;
  modelSlugs: string[];
  stock: number;
  pricingTiers: PricingTier[];
  specs: Spec[];
  images: ProductImage[];
  featured: boolean;
};

export type Subcategory = {
  slug: string;
  name: string;
  description: string;
};

export type CategoryFeatured = {
  kicker: string;
  title: string;
  productSlug: string;
};

export type Category = {
  slug: string;
  name: string;
  blurb: string;
  order: number;
  subcategories: Subcategory[];
  featured: CategoryFeatured;
};

export type VehicleModel = {
  slug: string;
  name: string;
  kind: string;
  blurb: string;
  order: number;
};

export type CatalogFilter = {
  category?: string;
  subcategory?: string;
  model?: string;
};

export type CartLine = {
  slug: string;
  qty: number;
};

export type OrderLine = {
  slug: string;
  title: string;
  unitPrice: number;
  qty: number;
  lineTotal: number;
};

export type Order = {
  id: string;
  userId: string;
  email: string | null;
  items: OrderLine[];
  total: number;
  status: "placed";
  createdAt: string;
};

export type Skill = {
  slug: string;
  name: string;
  category: string;
  description: string;
};

export type OrganizerPage = {
  slug: string;
  title: string;
  pageTitle: string;
  clientPrompt: string;
  detail: string;
  description: string;
  categorySlug: string;
  order: number;
};

export type CalendarType = "home" | "business";

export type Appointment = {
  id: string;
  calendar: CalendarType;
  title: string;
  description: string;
  date: string;
  startAt: string;
  endAt: string;
  url?: string;
  relatedPageSlug?: string;
};

export type PageRelatedNote = {
  pageSlug: string;
  body: string;
  updatedAt: string;
};

export type DataSource = "mongodb" | "seed";
