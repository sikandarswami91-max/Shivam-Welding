import { isDatabaseReady, isMongoUriConfigured } from "../config/db.js";

export function requireDbReady(_req, res, next) {
  if (!isMongoUriConfigured()) {
    return res.status(503).json({
      success: false,
      message:
        "Database connection is not configured on the server (missing MONGO_URI). Please call or WhatsApp us at 7388830745.",
    });
  }

  if (!isDatabaseReady()) {
    return res.status(503).json({
      success: false,
      message:
        "Database connection is not ready yet. Please try again in a moment or call us at 7388830745.",
    });
  }

  return next();
}
