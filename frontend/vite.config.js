import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  server: {
    port: 3000,
    proxy: {
      // Optional: jika mau proxy API tanpa CORS issue
      // "/api": "http://localhost:8000",
    },
  },
});
