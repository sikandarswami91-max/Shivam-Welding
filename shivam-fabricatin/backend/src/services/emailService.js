import {
  createMailerTransporter,
  getEmailConfigStatus,
} from "../config/mailer.js";
import { env } from "../config/env.js";

function escapeHtml(value = "") {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function stripHeaderControlChars(value = "") {
  return String(value).replace(/[\r\n]+/g, " ").trim();
}

export async function sendEnquiryEmail({
  name,
  phone,
  email,
  service,
  message,
}) {
  const configStatus = getEmailConfigStatus();
  if (!configStatus.configured) {
    const configError = new Error(
      "Email service is not configured on the server. Please call or WhatsApp us at 7388830745."
    );
    configError.statusCode = 503;
    throw configError;
  }

  const transporter = createMailerTransporter();
  if (!transporter) {
    const configError = new Error(
      "Email transporter could not be initialized. Please try again later."
    );
    configError.statusCode = 503;
    throw configError;
  }

  const safeName = stripHeaderControlChars(name);
  const safeService = stripHeaderControlChars(
    service || "General Fabrication Enquiry"
  );
  const safeEmail = email ? stripHeaderControlChars(email) : "";

  const subject = `[SHIVAM FABRICATIN] New Enquiry: ${safeService} - ${safeName}`;

  const textBody = [
    "New Customer Enquiry - SHIVAM FABRICATIN",
    "========================================",
    `Customer Name: ${name}`,
    `Phone Number: ${phone}`,
    `Email Address: ${email || "Not provided"}`,
    `Service Required: ${service}`,
    "",
    "Message:",
    message,
    "",
    `Submitted At: ${new Date().toISOString()}`,
  ].join("\n");

  const htmlBody = `
    <div style="font-family: Arial, Helvetica, sans-serif; color: #17212B; max-width: 600px; margin: 0 auto; border: 1px solid #E2E8F0; border-radius: 8px; overflow: hidden;">
      <div style="background-color: #142B45; color: #FFFFFF; padding: 20px 24px;">
        <h2 style="margin: 0; font-size: 20px;">SHIVAM FABRICATIN — New Customer Enquiry</h2>
      </div>
      <div style="padding: 24px; background-color: #FFFFFF;">
        <table style="width: 100%; border-collapse: collapse; font-size: 14px;">
          <tr>
            <td style="padding: 8px 0; font-weight: bold; width: 160px; color: #142B45;">Customer Name:</td>
            <td style="padding: 8px 0;">${escapeHtml(name)}</td>
          </tr>
          <tr>
            <td style="padding: 8px 0; font-weight: bold; color: #142B45;">Phone Number:</td>
            <td style="padding: 8px 0;">${escapeHtml(phone)}</td>
          </tr>
          <tr>
            <td style="padding: 8px 0; font-weight: bold; color: #142B45;">Email Address:</td>
            <td style="padding: 8px 0;">${email ? escapeHtml(email) : "Not provided"}</td>
          </tr>
          <tr>
            <td style="padding: 8px 0; font-weight: bold; color: #142B45;">Service Required:</td>
            <td style="padding: 8px 0;">${escapeHtml(service)}</td>
          </tr>
        </table>
        <div style="margin-top: 16px; padding: 14px; background-color: #F4F6F8; border-radius: 6px;">
          <div style="font-weight: bold; color: #142B45; margin-bottom: 6px; font-size: 14px;">Message:</div>
          <div style="white-space: pre-wrap; font-size: 14px; line-height: 1.5;">${escapeHtml(message)}</div>
        </div>
      </div>
    </div>
  `;

  let info;
  try {
    info = await transporter.sendMail({
      from: `"${stripHeaderControlChars(env.email.fromName)}" <${env.email.user}>`,
      to: env.email.to,
      replyTo: safeEmail || undefined,
      subject,
      text: textBody,
      html: htmlBody,
    });
  } catch {
    const deliveryError = new Error(
      "Unable to deliver your enquiry email right now. Please contact us directly on 7388830745."
    );
    deliveryError.statusCode = 502;
    throw deliveryError;
  }

  const hasAcceptedRecipient =
    Array.isArray(info?.accepted) && info.accepted.length > 0;
  const hasRejectedRecipient =
    Array.isArray(info?.rejected) && info.rejected.length > 0;

  if (!hasAcceptedRecipient || hasRejectedRecipient || !info?.messageId) {
    const confirmationError = new Error(
      "Email delivery was not confirmed by the mail server. Please contact us directly on 7388830745."
    );
    confirmationError.statusCode = 502;
    throw confirmationError;
  }

  return {
    messageId: info.messageId,
    accepted: info.accepted,
  };
}
