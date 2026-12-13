import app from "./app.js";
import {
  connectDB,
  disconnectDB,
  isMongoUriConfigured,
} from "./config/db.js";
import { env } from "./config/env.js";
import { getEmailConfigStatus } from "./config/mailer.js";

async function startBackend() {
  if (isMongoUriConfigured()) {
    try {
      await connectDB();
    } catch (error) {
      console.error(
        `[Database Startup Error] ${error instanceof Error ? error.message : String(error)}`
      );
      process.exit(1);
    }
  } else {
    console.warn(
      "[Database Config Warning] MONGO_URI is not set in backend/.env. Database-dependent routes (/api/contact, /api/enquiries) will return HTTP 503 until configured."
    );
  }

  const server = app.listen(env.port, () => {
    const emailConfig = getEmailConfigStatus();
    console.log(
      `Shivam Fabricatin backend listening on port ${env.port} (${env.nodeEnv})`
    );
    if (!emailConfig.configured) {
      console.warn(
        `[Email Config Warning] SMTP not ready. Missing: [${emailConfig.missing.join(", ")}] Invalid: [${emailConfig.invalid.join(", ")}]`
      );
    } else {
      console.log("[Email Config] Nodemailer SMTP configuration is ready.");
    }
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

startBackend();
