import { sveltekit } from "@sveltejs/kit/vite";
import tailwindcss from "@tailwindcss/vite";
import { resolve } from "node:path";
import { defineConfig } from "vite";

export default defineConfig({
    plugins: [tailwindcss(), sveltekit()],
    resolve: {
        dedupe: ["@omnigrid/style"],
    },
    server: {
        fs: {
            allow: [resolve("."), resolve("../../omnigrid/adapters/svelte"), resolve("../../omnigrid/style")],
        },
    },
    ssr: {
        noExternal: [/^@omnigrid\//],
    },
});
