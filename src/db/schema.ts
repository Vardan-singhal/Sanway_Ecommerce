import {
  pgTable,
  serial,
  text,
  integer,
  boolean,
  timestamp,
  jsonb,
} from "drizzle-orm/pg-core";

export interface OrderItemJson {
  productSlug: string;
  name: string;
  modelCode: string;
  quantity: number;
  unitPriceInr: number | null;
  imageUrl: string;
}

export const categories = pgTable("categories", {
  id: serial("id").primaryKey(),
  slug: text("slug").notNull().unique(),
  name: text("name").notNull(),
  description: text("description").notNull(),
  imageUrl: text("image_url").notNull(),
  sortOrder: integer("sort_order").notNull().default(0),
});

export const products = pgTable("products", {
  id: serial("id").primaryKey(),
  slug: text("slug").notNull().unique(),
  name: text("name").notNull(),
  modelCode: text("model_code").notNull(),
  categorySlug: text("category_slug").notNull(),
  shortDescription: text("short_description").notNull(),
  overview: text("overview").notNull(),
  imageUrl: text("image_url").notNull(),
  galleryImages: jsonb("gallery_images").$type<string[]>().notNull(),
  priceInr: integer("price_inr"),
  discountPriceInr: integer("discount_price_inr"),
  availability: text("availability").notNull().default("IN_STOCK"),
  isFeatured: boolean("is_featured").notNull().default(false),
  isBestseller: boolean("is_bestseller").notNull().default(false),
  features: jsonb("features").$type<string[]>().notNull(),
  specs: jsonb("specs").$type<Record<string, string>>().notNull(),
  certifications: jsonb("certifications").$type<string[]>().notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const reviews = pgTable("reviews", {
  id: serial("id").primaryKey(),
  productSlug: text("product_slug").notNull(),
  authorName: text("author_name").notNull(),
  authorLocation: text("author_location"),
  rating: integer("rating").notNull(),
  title: text("title").notNull(),
  comment: text("comment").notNull(),
  verifiedPurchase: boolean("verified_purchase").notNull().default(false),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const users = pgTable("users", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  email: text("email").notNull().unique(),
  phone: text("phone"),
  passwordHash: text("password_hash").notNull(),
  defaultAddress: text("default_address"),
  city: text("city"),
  state: text("state"),
  pinCode: text("pin_code"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const orders = pgTable("orders", {
  id: serial("id").primaryKey(),
  orderNumber: text("order_number").notNull().unique(),
  userId: integer("user_id"),
  customerName: text("customer_name").notNull(),
  email: text("email").notNull(),
  phone: text("phone").notNull(),
  address: text("address").notNull(),
  city: text("city").notNull(),
  state: text("state").notNull(),
  pinCode: text("pin_code").notNull(),
  paymentMethod: text("payment_method").notNull(),
  paymentStatus: text("payment_status").notNull(),
  orderStatus: text("order_status").notNull(),
  items: jsonb("items").$type<OrderItemJson[]>().notNull(),
  subtotalInr: integer("subtotal_inr"),
  shippingInr: integer("shipping_inr").notNull().default(0),
  gstInr: integer("gst_inr"),
  discountCode: text("discount_code"),
  discountInr: integer("discount_inr").notNull().default(0),
  totalInr: integer("total_inr"),
  notes: text("notes"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const newsletterSubscribers = pgTable("newsletter_subscribers", {
  id: serial("id").primaryKey(),
  email: text("email").notNull().unique(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const inquiries = pgTable("inquiries", {
  id: serial("id").primaryKey(),
  type: text("type").notNull(),
  name: text("name").notNull(),
  email: text("email"),
  phone: text("phone").notNull(),
  companyName: text("company_name"),
  cityState: text("city_state"),
  productInterest: text("product_interest"),
  estimatedVolume: text("estimated_volume"),
  message: text("message").notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export type CategoryRecord = typeof categories.$inferSelect;
export type ProductRecord = typeof products.$inferSelect;
export type ReviewRecord = typeof reviews.$inferSelect;
export type OrderRecord = typeof orders.$inferSelect;
