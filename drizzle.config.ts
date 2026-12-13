import { defineConfig } from "drizzle-kit";

export default defineConfig({
    dialect: "postgresql",
    schema: "./libs/database/schema/index.ts",
    out: "./libs/database/migrations",
    dbCredentials: {
        url: "postgresql://steplane:steplane@localhost:5432/steplane",
    }
});
