import { defineConfig } from "drizzle-kit";

process.loadEnvFile(".env");

// db:studio 전용. 마이그레이션은 test-react가 관리하므로 여기서는 generate/migrate를 쓰지 않는다.
export default defineConfig({
  dialect: "postgresql",
  schema: "./server/db/schema.ts",
  dbCredentials: { url: process.env.DATABASE_URL! },
});
