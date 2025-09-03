import { defineConfig } from "vite";
import vue from "@vitejs/plugin-vue";
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
	root: __dirname,
	plugins: [vue(), tailwindcss()],
	define: {
		"import.meta.env.BUILD_TIME": JSON.stringify(new Date().toISOString()),
		"process.env.NODE_ENV": JSON.stringify(process.env.NODE_ENV) // Needed for vue3
	},
	build: {
		target: "es2020",
		lib: {
			entry: "sdk.js",
			name: "skd", 
			fileName: (format) => `sdk.${format}.js`,
			formats: ['es']
		},
		minify: true
	}
})