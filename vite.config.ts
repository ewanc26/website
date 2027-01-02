import adapter from "@sveltejs/adapter-cloudflare";
import { sveltekit } from "@sveltejs/kit/vite";
import { vitePreprocess } from "@sveltejs/vite-plugin-svelte";
import tailwindcss from "@tailwindcss/vite";
import { defineConfig } from "vite";

export default defineConfig({
  plugins: [
    tailwindcss(),
    sveltekit({
      preprocess: vitePreprocess(),
      // Cloudflare Workers: static assets plus a Worker for server
      // routes. Moved off Vercel after its Hobby account-level disable
      // took every deployment to 402.
      adapter: adapter(),
    }),
  ],
  assetsInclude: ["**/*.wasm"],
});
