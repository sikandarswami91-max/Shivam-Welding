import { validationResult } from "express-validator";

export function validateRequest(req, res, next) {
  const errors = validationResult(req);

  if (!errors.isEmpty()) {
    const formattedErrors = {};
    for (const err of errors.array()) {
      if (err.path && !formattedErrors[err.path]) {
        formattedErrors[err.path] = err.msg;
      }
    }

    return res.status(400).json({
      success: false,
      message: "Please check the highlighted form fields and try again.",
      errors: formattedErrors,
    });
  }

  return next();
}
