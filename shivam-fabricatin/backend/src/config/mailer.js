import nodemailer from "nodemailer";
import { env } from "./env.js";

export function getEmailConfigStatus() {
  const missing = [];
  const invalid = [];

  if (!env.email.host) {
    missing.push("EMAIL_HOST");
  }

  if (!env.email.rawPort) {
    missing.push("EMAIL_PORT");
  } else if (
    env.email.port === null ||
    env.email.port < 1 ||
    env.email.port > 65535
  ) {
    invalid.push("EMAIL_PORT");
  }

  if (!env.email.rawSecure) {
    missing.push("EMAIL_SECURE");
  } else if (env.email.rawSecure !== "true" && env.email.rawSecure !== "false") {
    invalid.push("EMAIL_SECURE");
  }

  if (!env.email.user) {
    missing.push("EMAIL_USER");
  }

  if (!env.email.pass || !env.email.pass.trim()) {
    missing.push("EMAIL_PASS");
  }

  if (!env.email.to) {
    missing.push("EMAIL_TO");
  }

  const configured = missing.length === 0 && invalid.length === 0;

  return {
    configured,
    status: configured ? "configured" : "missing_or_invalid_configuration",
    missing,
    invalid,
  };
}

export function isEmailConfigured() {
  return getEmailConfigStatus().configured;
}

export function createMailerTransporter() {
  if (!isEmailConfigured()) {
    return null;
  }

  return nodemailer.createTransport({
    host: env.email.host,
    port: env.email.port,
    secure: env.email.secure,
    auth: {
      user: env.email.user,
      pass: env.email.pass,
    },
    connectionTimeout: 10000,
    greetingTimeout: 10000,
    socketTimeout: 15000,
  });
}
