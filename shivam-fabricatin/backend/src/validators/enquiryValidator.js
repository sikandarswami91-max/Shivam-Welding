import { body } from "express-validator";

export const enquiryValidator = [
  body("name")
    .trim()
    .notEmpty()
    .withMessage("Customer name is required.")
    .isLength({ min: 2, max: 100 })
    .withMessage("Name must be between 2 and 100 characters."),

  body("phone")
    .trim()
    .notEmpty()
    .withMessage("Phone number is required.")
    .customSanitizer((value) => value.replace(/[\s\-()]/g, ""))
    .matches(/^(\+91)?[6-9]\d{9}$/)
    .withMessage("Please enter a valid 10-digit Indian mobile number."),

  body("email")
    .optional({ values: "falsy" })
    .trim()
    .isEmail()
    .withMessage("Please enter a valid email address.")
    .normalizeEmail()
    .isLength({ max: 120 })
    .withMessage("Email must be under 120 characters."),

  body("service")
    .trim()
    .notEmpty()
    .withMessage("Please select a required service.")
    .isLength({ min: 2, max: 120 })
    .withMessage("Service selection is invalid."),

  body("message")
    .trim()
    .notEmpty()
    .withMessage("Please describe your fabrication requirement.")
    .isLength({ min: 10, max: 2000 })
    .withMessage("Message must be between 10 and 2000 characters."),
];
