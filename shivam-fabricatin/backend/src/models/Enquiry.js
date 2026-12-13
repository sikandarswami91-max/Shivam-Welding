import mongoose from "mongoose";

const EnquirySchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Customer name is required."],
      trim: true,
      minlength: 2,
      maxlength: 100,
    },
    phone: {
      type: String,
      required: [true, "Phone number is required."],
      trim: true,
      maxlength: 20,
    },
    email: {
      type: String,
      trim: true,
      lowercase: true,
      maxlength: 120,
      default: "",
    },
    service: {
      type: String,
      required: [true, "Service selection is required."],
      trim: true,
      minlength: 2,
      maxlength: 120,
    },
    message: {
      type: String,
      required: [true, "Requirement message is required."],
      trim: true,
      minlength: 10,
      maxlength: 2000,
    },
    source: {
      type: String,
      enum: ["contact", "enquiry"],
      default: "enquiry",
    },
    status: {
      type: String,
      enum: ["new", "contacted", "closed"],
      default: "new",
    },
    emailDelivery: {
      status: {
        type: String,
        enum: ["sent", "failed", "not_configured"],
        default: "not_configured",
      },
      messageId: {
        type: String,
        default: null,
      },
      errorMessage: {
        type: String,
        default: null,
      },
    },
  },
  {
    timestamps: true,
    versionKey: false,
  }
);

EnquirySchema.index({ createdAt: -1 });
EnquirySchema.index({ status: 1, createdAt: -1 });

const Enquiry =
  mongoose.models.Enquiry || mongoose.model("Enquiry", EnquirySchema);

export default Enquiry;
