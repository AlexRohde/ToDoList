import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
    base: "/",
    plugins: [react()],
    server: {
        open: false,
        host: "localhost",
        port: 5173,
        proxy: {
            "/api": {
                target: "http://localhost:5000",
                changeOrigin: false,
                secure: false
            }
        }
    },
    build: {
        outDir: "dist",
        emptyOutDir: true
    }
});
