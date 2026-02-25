import { defineConfig } from "drizzle-kit";
import { DB_URL } from "./src/config";

export default defineConfig({
  schema: "./src/db/schema/*",          // or "./src/db/schema/*.ts"
  out: "./src/db/migrations",
  dialect: "postgresql",              // ✅ REQUIRED
  dbCredentials: {
    url: DB_URL as string,             // ✅ renamed
  },

  verbose: true,
  strict: true,
});
