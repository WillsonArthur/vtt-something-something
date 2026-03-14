import path from "node:path";
import { defineConfig } from "vitest/config";

export default defineConfig({
	test: {
		environment: "jsdom",
		globals: true,
		include: [
			"**/__tests__/**/*.test.ts",
			"**/__tests__/**/*.test.tsx",
			"**/*.test.ts",
			"**/*.test.tsx",
		],
		exclude: ["node_modules", ".next"],
		coverage: {
			provider: "v8",
			reporter: ["text", "json", "html"],
			include: ["lib/**/*.ts", "app/**/*.ts", "app/**/*.tsx"],
		},
	},
	resolve: {
		alias: {
			"@": path.resolve(__dirname, "./"),
		},
	},
});
