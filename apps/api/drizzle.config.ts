import { defineConfig } from "drizzle-kit";

export default defineConfig({
  schema: "./src/db/schema.ts",
  out: "./drizzle", 
  dialect: "mysql",
  dbCredentials: {
    url: "mysql://root:123456@localhost:3306/doc-flow",
  },
});