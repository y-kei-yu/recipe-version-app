import { configDefaults, defineConfig } from "vitest/config";

export default defineConfig({
  resolve: {
    tsconfigPaths: true,
  },
  test: {
    projects: [
      {
        extends: true,
        test: {
          name: "unit",
          environment: "jsdom",
          setupFiles: ["./vitest.setup.ts"],
          exclude: [...configDefaults.exclude, "__tests__/integration/**"],
        },
      },
      {
        extends: true,
        test: {
          name: "integration",
          environment: "node",
          include: ["__tests__/integration/**/*.test.ts"],
          fileParallelism: false,
          env: {
            DATABASE_URL:
              "postgresql://recipe:recipe@localhost:5432/recipe_version_app_test",
          },
        },
      },
    ],
  },
});
