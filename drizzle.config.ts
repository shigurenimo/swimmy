import { defineConfig } from "drizzle-kit"

export default defineConfig({
  dialect: "sqlite",
  driver: "d1-http",
  schema: "./db/schema.ts",
  out: "./db/migrations",
  dbCredentials: {
    accountId: "5b7537bae3233beb7ebbcdb7f47c3ec0",
    databaseId: "c4e2e44d-6c2e-493c-8b8b-464a7ad3cd4b",
    token: process.env.CLOUDFLARE_API_TOKEN ?? "",
  },
})
