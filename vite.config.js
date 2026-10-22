import { defineConfig } from "vite";
export default defineConfig({
  base: "./",
  build: {
    rollupOptions: {
      input: { invitation: "index.html", flowers: "flower.html" },
    },
  },
});
