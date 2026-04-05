import path from "node:path";
import { fileURLToPath } from "node:url";
import react from "@vitejs/plugin-react";
import { defineConfig, externalizeDepsPlugin } from "electron-vite";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

export default defineConfig({
	main: {
		entry: "src/main/index.ts",
		vite: {
			plugins: [externalizeDepsPlugin()],
		},
	},
	preload: {
		input: "src/preload/index.ts",
		vite: {
			plugins: [externalizeDepsPlugin()],
		},
	},
	renderer: {
		root: "src/renderer",
		publicDir: "../../public",
		resolve: {
			alias: {
				"@": path.resolve(__dirname, "src"),
			},
		},
		plugins: [react()],
		build: {
			target: "esnext",
			minify: "terser",
			terserOptions: {
				compress: {
					drop_console: true,
					drop_debugger: true,
					pure_funcs: ["console.log", "console.debug"],
				},
			},
			rollupOptions: {
				output: {
					manualChunks: {
						pixi: ["pixi.js"],
						"react-vendor": ["react", "react-dom"],
						"video-processing": ["mediabunny", "mp4box", "@fix-webm-duration/fix"],
					},
				},
			},
			chunkSizeWarningLimit: 1000,
		},
	},
});
