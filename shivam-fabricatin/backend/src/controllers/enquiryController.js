import Enquiry from "../models/Enquiry.js";
import { sendEnquiryEmail } from "../services/emailService.js";

export async function submitEnquiry(req, res, next) {
  try {
    const cleanName = String(req.body.name || "").trim();
    const cleanPhone = String(req.body.phone || "").trim();
    const cleanEmail = req.body.email
      ? String(req.body.email).trim().toLowerCase()
      : "";
    const cleanService = String(req.body.service || "").trim();
    const cleanMessage = String(req.body.message || "").trim();
    const source = req.baseUrl?.includes("contact") ? "contact" : "enquiry";

    const savedEnquiry = await Enquiry.create({
      name: cleanName,
      phone: cleanPhone,
      email: cleanEmail,
      service: cleanService,
      message: cleanMessage,
      source,
    });

    try {
      const result = await sendEnquiryEmail({
        name: cleanName,
        phone: cleanPhone,
        email: cleanEmail,
        service: cleanService,
        message: cleanMessage,
      });

      savedEnquiry.emailDelivery = {
        status: "sent",
        messageId: result.messageId || null,
        errorMessage: null,
      };
      await savedEnquiry.save();

      return res.status(201).json({
        success: true,
        message:
          "Thank you. Your enquiry has been saved and sent to our team.",
        enquiryId: String(savedEnquiry._id),
        referenceId: result.messageId || null,
        emailSent: true,
      });
    } catch (emailError) {
      const statusCode = emailError?.statusCode || 502;
      const deliveryStatus = statusCode === 503 ? "not_configured" : "failed";

      savedEnquiry.emailDelivery = {
        status: deliveryStatus,
        messageId: null,
        errorMessage: emailError?.message || "Email delivery failed.",
      };
      await savedEnquiry.save();

      return res.status(statusCode).json({
        success: false,
        enquirySaved: true,
        enquiryId: String(savedEnquiry._id),
        emailSent: false,
        message:
          statusCode === 503
            ? "Your enquiry was saved, but email notification is not configured on the server. Please call or WhatsApp us at 7388830745."
            : "Your enquiry was saved, but we could not send the email notification right now. Please contact us directly on 7388830745.",
      });
    }
  } catch (error) {
    return next(error);
  }
}
