import { defineConfig } from "vite";
export default defineConfig({
  base: "./",
  build: {
    rollupOptions: {
      input: {
        invitation: "index.html",
        flowers: "flowers/index.html",
        legacyFlowers: "flower.html",
      },
    },
  },
});
