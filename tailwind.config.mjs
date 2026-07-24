/** @type {import('tailwindcss').Config} */
export default {
	darkMode: "class",
	content: ["./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}"],
	theme: {
		extend: {
			typography: {
				project: {
					css: {
						fontSize: "0.9375rem",
						lineHeight: "1.65",
						p: {
							marginTop: "0.65em",
							marginBottom: "0.65em",
						},
						h2: {
							fontSize: "1.25rem",
							marginTop: "1.75em",
							marginBottom: "0.5em",
						},
						h3: {
							fontSize: "1.0625rem",
							marginTop: "1.35em",
							marginBottom: "0.4em",
						},
						ul: {
							marginTop: "0.5em",
							marginBottom: "0.75em",
						},
						li: {
							marginTop: "0.2em",
							marginBottom: "0.2em",
						},
						iframe: {
							marginTop: "1em",
							marginBottom: "1.25em",
						},
						img: {
							marginTop: "1em",
							marginBottom: "1em",
						},
					},
				},
			},
		},
	},
	plugins: [require("@tailwindcss/typography")],
};
