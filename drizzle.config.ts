import { defineConfig } from "drizzle-kit";

export default defineConfig({
  schema: "./src/db/schema.ts",
  out: "./drizzle",
  dialect: "sqlite",
  driver: "d1-http",
  dbCredentials: {
    accountId: "cloudflare-account-id",
    databaseId: "linax-db",
    token: "cloudflare-api-token",
  },
});
