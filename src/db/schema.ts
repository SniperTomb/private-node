import { sqliteTable, text, integer } from "drizzle-orm/sqlite-core";

export const users = sqliteTable("users", {
  id: text("id").primaryKey(), // Could be a UUID or Provider ID
  email: text("email").notNull().unique(),
  credits: integer("credits").default(10).notNull(),
  createdAt: integer("created_at", { mode: "timestamp" }).notNull().default(new Date()),
});

export const generations = sqliteTable("generations", {
  id: text("id").primaryKey(),
  userId: text("user_id").notNull().references(() => users.id),
  toolType: text("tool_type").notNull(), // 'brand-name', 'logo', etc.
  prompt: text("prompt").notNull(),
  output: text("output").notNull(), // JSON string or text content
  modelUsed: text("model_used").notNull(),
  cost: integer("cost").notNull(),
  createdAt: integer("created_at", { mode: "timestamp" }).notNull().default(new Date()),
});

export const brandKits = sqliteTable("brand_kits", {
  id: text("id").primaryKey(),
  userId: text("user_id").notNull().references(() => users.id),
  name: text("name").notNull(),
  colors: text("colors"), // JSON string of hex codes
  fonts: text("fonts"), // JSON string of font names
  createdAt: integer("created_at", { mode: "timestamp" }).notNull().default(new Date()),
});
