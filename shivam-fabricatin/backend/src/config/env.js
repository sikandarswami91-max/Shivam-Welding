import dotenv from "dotenv";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const backendEnvPath = path.resolve(__dirname, "../../.env");

if (fs.existsSync(backendEnvPath)) {
  dotenv.config({ path: backendEnvPath });
}
dotenv.config();

const parseOrigins = (value) => {
  if (!value) {
    return ["http://localhost:3000"];
  }
  return value
    .split(",")
    .map((origin) => origin.trim().replace(/\/+$/, ""))
    .filter(Boolean);
};

const rawHost = (process.env.EMAIL_HOST || process.env.SMTP_HOST || "").trim();
const rawPort = (process.env.EMAIL_PORT || process.env.SMTP_PORT || "").trim();
const rawSecure = (
  process.env.EMAIL_SECURE ||
  process.env.SMTP_SECURE ||
  ""
)
  .trim()
  .toLowerCase();
const rawUser = (process.env.EMAIL_USER || process.env.SMTP_USER || "").trim();
const rawPass = process.env.EMAIL_PASS || process.env.SMTP_PASS || "";
const rawTo = (
  process.env.EMAIL_TO ||
  process.env.CONTACT_RECEIVER_EMAIL ||
  ""
).trim();
const rawMongoUri = (process.env.MONGO_URI || "").trim();

const parsedPort = Number(rawPort);

export const env = {
  port: Number(process.env.PORT) || 5000,
  nodeEnv: process.env.NODE_ENV || "development",
  mongoUri: rawMongoUri,
  frontendOrigins: parseOrigins(
    process.env.FRONTEND_URL || process.env.CORS_ORIGIN
  ),
  email: {
    host: rawHost,
    rawPort,
    port: Number.isInteger(parsedPort) && parsedPort > 0 ? parsedPort : null,
    rawSecure,
    secure: rawSecure === "true",
    user: rawUser,
    pass: rawPass,
    to: rawTo,
    fromName: (
      process.env.EMAIL_FROM_NAME ||
      process.env.SMTP_FROM_NAME ||
      "SHIVAM FABRICATIN Website"
    ).trim(),
  },
  rateLimit: {
    windowMs: Number(process.env.RATE_LIMIT_WINDOW_MS) || 15 * 60 * 1000,
    max: Number(process.env.RATE_LIMIT_MAX) || 100,
    contactMax: Number(process.env.CONTACT_RATE_LIMIT_MAX) || 10,
  },
};
