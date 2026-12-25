import { copyFileSync } from "node:fs";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

const isVercel = Boolean(process.env.VERCEL);

// GitHub Pages has no rewrites, so opening /contact directly would show its own
// 404 page. Serving the app as 404.html lets the router handle the address.
const githubPagesFallback = {
  name: "github-pages-fallback",
  apply: "build",
  closeBundle() {
    if (!isVercel) copyFileSync("dist/index.html", "dist/404.html");
  },
};

export default defineConfig({
  base: isVercel ? "/" : "/Phronix_Team_Web/",
  plugins: [react(), githubPagesFallback],
  server: {
    port: 5173,
    allowedHosts: ["compare-hastily-handlebar.ngrok-free.dev"],
  },
});
