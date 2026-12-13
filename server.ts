import dotenv from "dotenv";
import express from "express";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import {
  connectDB,
  disconnectDB,
  isMongoUriConfigured,
} from "./shivam-fabricatin/backend/src/config/db.js";
import healthRoutes from "./shivam-fabricatin/backend/src/routes/healthRoutes.js";
import contactRoutes from "./shivam-fabricatin/backend/src/routes/contactRoutes.js";
import enquiryRoutes from "./shivam-fabricatin/backend/src/routes/enquiryRoutes.js";
import { errorHandler } from "./shivam-fabricatin/backend/src/middleware/errorHandler.js";

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  if (isMongoUriConfigured()) {
    try {
      await connectDB();
    } catch (error) {
      console.error(
        `[Database Startup Error] ${error instanceof Error ? error.message : String(error)}`
      );
    }
  } else {
    console.warn(
      "[Database Config Warning] MONGO_URI is not configured. Database-dependent routes will return HTTP 503."
    );
  }

  const app = express();
  const port = Number(process.env.PORT) || 3000;
  const isProd = process.env.NODE_ENV === "production";

  app.set("trust proxy", 1);
  app.use(express.json({ limit: "64kb" }));
  app.use(express.urlencoded({ extended: false, limit: "64kb" }));

  // Mount SHIVAM FABRICATIN backend API routes for live Preview communication
  app.use("/health", healthRoutes);
  app.use("/api/health", healthRoutes);
  app.use("/api/contact", contactRoutes);
  app.use("/api/enquiries", enquiryRoutes);
  app.use("/api", (_req, res) => {
    res.status(404).json({ success: false, message: "API route not found" });
  });

  if (!isProd) {
    const { createServer: createViteServer } = await import("vite");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, "dist");
    app.use(express.static(distDir));
    app.get("*", (_req, res) => {
      const indexFile = path.join(distDir, "index.html");
      if (fs.existsSync(indexFile)) {
        res.sendFile(indexFile);
      } else {
        res.status(404).send("Build output not found");
      }
    });
  }

  app.use(errorHandler);

  const server = app.listen(port, "0.0.0.0", () => {
    console.log(`SHIVAM FABRICATIN preview server listening on port ${port}`);
  });

  const shutdown = async () => {
    await disconnectDB();
    server.close(() => {
      process.exit(0);
    });
  };

  process.on("SIGTERM", shutdown);
  process.on("SIGINT", shutdown);
}

startServer();
