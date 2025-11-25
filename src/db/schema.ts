import { sqliteTable, text, integer } from "drizzle-orm/sqlite-core";
import { sql } from "drizzle-orm";

export const users = sqliteTable("users", {
  id: text("id").primaryKey(),
  email: text("email").notNull().unique(),
  name: text("name"),
  credits: integer("credits").default(10).notNull(),
  plan: text("plan").default("free").notNull(), // 'free', 'pro'
  role: text("role").default("user").notNull(), // 'user', 'admin'
  stripeCustomerId: text("stripe_customer_id"),
  preferences: text("preferences"), // JSON string
  createdAt: integer("created_at", { mode: "timestamp" }).notNull().default(sql`(unixepoch())`),
});

export const generations = sqliteTable("generations", {
  id: text("id").primaryKey(),
  userId: text("user_id").references(() => users.id), // Nullable for anonymous/guest usage tracking if needed, though usually we force sign up for persistence
  toolType: text("tool_type").notNull(),
  prompt: text("prompt").notNull(),
  output: text("output").notNull(),
  modelUsed: text("model_used").notNull(),
  cost: integer("cost").notNull(),
  createdAt: integer("created_at", { mode: "timestamp" }).notNull().default(sql`(unixepoch())`),
});

export const brandKits = sqliteTable("brand_kits", {
  id: text("id").primaryKey(),
  userId: text("user_id").notNull().references(() => users.id),
  name: text("name").notNull(),
  colors: text("colors"),
  fonts: text("fonts"),
  createdAt: integer("created_at", { mode: "timestamp" }).notNull().default(sql`(unixepoch())`),
});
