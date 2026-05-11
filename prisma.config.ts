import "dotenv/config";
import { defineConfig } from "prisma/config";

const isDev = process.env.NODE_ENV === "dev";

export default defineConfig({
  schema: "prisma/schema.prisma",
  migrations: {
    path: "prisma/migrations",
    seed: isDev
      ? "tsx prisma/seeds/index.ts" 
      : "node dist/prisma/seeds/index.js" 
  },
  datasource: {
    url: process.env["DATABASE_URL"],
  },
});
