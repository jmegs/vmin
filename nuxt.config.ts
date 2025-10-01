import tailwindcss from "@tailwindcss/vite";

export default defineNuxtConfig({
	compatibilityDate: "2025-07-15",
	css: ["~/app.css"],
	devtools: { enabled: true },
	vite: {
		plugins: [tailwindcss()],
	},
});
