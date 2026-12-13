import { Router } from "express";
import { submitEnquiry } from "../controllers/enquiryController.js";
import { requireDbReady } from "../middleware/dbReady.js";
import { contactRateLimiter } from "../middleware/rateLimiter.js";
import { validateRequest } from "../middleware/validateRequest.js";
import { enquiryValidator } from "../validators/enquiryValidator.js";

const router = Router();

router.post(
  "/",
  contactRateLimiter,
  requireDbReady,
  enquiryValidator,
  validateRequest,
  submitEnquiry
);

export default router;
