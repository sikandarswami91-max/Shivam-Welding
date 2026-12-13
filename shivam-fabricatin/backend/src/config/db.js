import mongoose from "mongoose";
import { env } from "./env.js";

const READY_STATE_LABELS = {
  0: "disconnected",
  1: "connected",
  2: "connecting",
  3: "disconnecting",
};

let listenersRegistered = false;
let lastConnectionError = null;

function sanitizeErrorMessage(err) {
  const raw = err instanceof Error ? err.message : String(err || "Unknown database error");
  return raw.replace(/mongodb(\+srv)?:\/\/[^@\s]+@/gi, "mongodb$1://***:***@");
}

function registerConnectionListeners() {
  if (listenersRegistered) return;
  listenersRegistered = true;

  mongoose.connection.on("connected", () => {
    lastConnectionError = null;
    console.log(
      `[MongoDB] Connected successfully to database "${mongoose.connection.name || "default"}".`
    );
  });

  mongoose.connection.on("reconnected", () => {
    lastConnectionError = null;
    console.log("[MongoDB] Connection restored.");
  });

  mongoose.connection.on("disconnected", () => {
    console.warn("[MongoDB] Connection disconnected.");
  });

  mongoose.connection.on("error", (err) => {
    lastConnectionError = sanitizeErrorMessage(err);
    console.error(`[MongoDB Error] ${lastConnectionError}`);
  });
}

export function isMongoUriConfigured() {
  return Boolean(env.mongoUri);
}

export function isValidMongoUri(uri = env.mongoUri) {
  return /^mongodb(\+srv)?:\/\/.+/i.test((uri || "").trim());
}

export function isDatabaseReady() {
  return mongoose.connection.readyState === 1;
}

export function getDatabaseStatus() {
  const configured = isMongoUriConfigured();
  const validFormat = configured ? isValidMongoUri(env.mongoUri) : false;
  const readyState = mongoose.connection.readyState;
  const connected = readyState === 1;

  let status = "not_configured";
  if (configured && !validFormat) {
    status = "invalid_configuration";
  } else if (configured) {
    status = READY_STATE_LABELS[readyState] || "disconnected";
    if (!connected && lastConnectionError && readyState === 0) {
      status = "error";
    }
  }

  return {
    configured,
    connected,
    readyState,
    status,
    ...(connected && mongoose.connection.name
      ? { databaseName: mongoose.connection.name }
      : {}),
    ...(lastConnectionError && !connected
      ? { lastError: lastConnectionError }
      : {}),
  };
}

export async function connectDB() {
  registerConnectionListeners();

  if (!isMongoUriConfigured()) {
    const configError = new Error(
      "MONGO_URI environment variable is missing in backend/.env."
    );
    configError.statusCode = 503;
    lastConnectionError = configError.message;
    throw configError;
  }

  if (!isValidMongoUri(env.mongoUri)) {
    const formatError = new Error(
      "MONGO_URI must be a valid mongodb:// or mongodb+srv:// connection string."
    );
    formatError.statusCode = 500;
    lastConnectionError = formatError.message;
    throw formatError;
  }

  if (mongoose.connection.readyState === 1) {
    return mongoose.connection;
  }

  mongoose.set("strictQuery", true);

  try {
    await mongoose.connect(env.mongoUri, {
      serverSelectionTimeoutMS: 10000,
      socketTimeoutMS: 45000,
      maxPoolSize: 10,
    });
    lastConnectionError = null;
    return mongoose.connection;
  } catch (err) {
    lastConnectionError = sanitizeErrorMessage(err);
    const connectionError = new Error(
      `Failed to connect to MongoDB Atlas: ${lastConnectionError}`
    );
    connectionError.statusCode = 503;
    throw connectionError;
  }
}

export async function disconnectDB() {
  if (mongoose.connection.readyState !== 0) {
    await mongoose.disconnect();
  }
}
