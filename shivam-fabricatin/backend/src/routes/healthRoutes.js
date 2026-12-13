import { Router } from "express";
import { getDatabaseStatus } from "../config/db.js";
import { getEmailConfigStatus } from "../config/mailer.js";

const router = Router();

router.get("/", (_req, res) => {
  const emailConfig = getEmailConfigStatus();
  const dbStatus = getDatabaseStatus();

  res.status(200).json({
    success: true,
    service: "shivam-fabricatin-backend",
    status:
      dbStatus.connected && emailConfig.configured
        ? "ok"
        : "degraded",
    databaseConfigured: dbStatus.configured,
    databaseConnected: dbStatus.connected,
    databaseStatus: dbStatus.status,
    database: dbStatus,
    emailConfigured: emailConfig.configured,
    emailStatus: emailConfig.status,
    ...(emailConfig.missing.length > 0
      ? { missingEmailVars: emailConfig.missing }
      : {}),
    ...(emailConfig.invalid.length > 0
      ? { invalidEmailVars: emailConfig.invalid }
      : {}),
    timestamp: new Date().toISOString(),
  });
});

export default router;
