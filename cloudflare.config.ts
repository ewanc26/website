import { bindings, defineConfig } from "cf/config";

export default defineConfig({
  worker: {
    name: "ewancroft-website",
    compatibilityDate: "2026-12-30",
    compatibilityFlags: ["nodejs_compat"],
    domains: ["ewancroft.uk", "www.ewancroft.uk"],
    env: {
      ASSETS: bindings.assets(),
      GITHUB_USERNAME: bindings.text("ewanc26"),
    },
  },
});
