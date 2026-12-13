import { useEffect, useState } from "react";
import { motion } from "motion/react";
import { AlertCircle, CheckCircle2, Loader2, Send } from "lucide-react";
import { useSite } from "../context/SiteContext";
import { SERVICES } from "../../shivam-fabricatin/frontend/src/data/services.js";
import { submitEnquiry } from "../lib/business";

const INITIAL_FORM = {
  name: "",
  phone: "",
  email: "",
  service: "",
  message: "",
};

export default function ContactForm({
  defaultService = "",
}: {
  defaultService?: string;
}) {
  const { lang, t } = useSite();
  const [formData, setFormData] = useState({
    ...INITIAL_FORM,
    service: defaultService,
  });
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [statusMessage, setStatusMessage] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);

  useEffect(() => {
    if (defaultService) {
      setFormData((prev) => ({ ...prev, service: defaultService }));
    }
  }, [defaultService]);

  const validateClient = () => {
    const errors: Record<string, string> = {};
    const trimmedName = formData.name.trim();
    const cleanedPhone = formData.phone.replace(/[\s\-()]/g, "");
    const trimmedEmail = formData.email.trim();
    const trimmedService = formData.service.trim();
    const trimmedMessage = formData.message.trim();

    if (trimmedName.length < 2) {
      errors.name = t.contactPage.validation.nameRequired;
    }

    if (!cleanedPhone) {
      errors.phone = t.contactPage.validation.phoneRequired;
    } else if (!/^(\+91)?[6-9]\d{9}$/.test(cleanedPhone)) {
      errors.phone = t.contactPage.validation.phoneInvalid;
    }

    if (trimmedEmail && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      errors.email = t.contactPage.validation.emailInvalid;
    }

    if (!trimmedService) {
      errors.service = t.contactPage.validation.serviceRequired;
    }

    if (trimmedMessage.length < 10) {
      errors.message = t.contactPage.validation.messageRequired;
    }

    return errors;
  };

  const handleChange = (
    event: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >
  ) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (fieldErrors[name]) {
      setFieldErrors((prev) => ({ ...prev, [name]: "" }));
    }
    if (statusMessage) {
      setStatusMessage(null);
    }
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (isSubmitting) return;

    const errors = validateClient();
    if (Object.keys(errors).length > 0) {
      setFieldErrors(errors);
      return;
    }

    setIsSubmitting(true);
    setStatusMessage(null);

    try {
      const response = await submitEnquiry({
        name: formData.name.trim(),
        phone: formData.phone.trim(),
        email: formData.email.trim(),
        service: formData.service.trim(),
        message: formData.message.trim(),
      });

      setStatusMessage({
        type: "success",
        text: response?.message || t.contactPage.successTitle,
      });
      setFormData({ ...INITIAL_FORM });
      setFieldErrors({});
    } catch (err) {
      const typedErr = err as Error & {
        fieldErrors?: Record<string, string> | null;
      };
      if (typedErr.fieldErrors) {
        setFieldErrors(typedErr.fieldErrors);
      }
      setStatusMessage({
        type: "error",
        text: typedErr.message || t.contactPage.errorTitle,
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="rounded-xl border border-border-subtle bg-white p-6 shadow-xs sm:p-8"
    >
      <h2 className="text-2xl font-bold tracking-tight text-navy">
        {t.contactPage.formHeading}
      </h2>
      <p className="mt-2 text-sm leading-relaxed text-ink-muted">
        {t.contactPage.formSubheading}
      </p>

      {statusMessage && (
        <div
          role={statusMessage.type === "error" ? "alert" : "status"}
          className={`mt-5 flex items-start gap-3 rounded-lg border p-4 text-sm ${
            statusMessage.type === "success"
              ? "border-emerald-200 bg-emerald-50 text-emerald-900"
              : "border-red-200 bg-red-50 text-red-900"
          }`}
        >
          {statusMessage.type === "success" ? (
            <CheckCircle2
              className="mt-0.5 h-5 w-5 shrink-0 text-emerald-700"
              aria-hidden="true"
            />
          ) : (
            <AlertCircle
              className="mt-0.5 h-5 w-5 shrink-0 text-red-700"
              aria-hidden="true"
            />
          )}
          <div>
            <p className="font-semibold">
              {statusMessage.type === "success"
                ? t.contactPage.successTitle
                : t.contactPage.errorTitle}
            </p>
            <p className="mt-0.5">{statusMessage.text}</p>
          </div>
        </div>
      )}

      <div className="mt-6 space-y-5">
        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label
              htmlFor="enquiry-name"
              className="block text-sm font-semibold text-navy"
            >
              {t.contactPage.nameLabel} <span className="text-orange">*</span>
            </label>
            <input
              id="enquiry-name"
              name="name"
              type="text"
              required
              autoComplete="name"
              value={formData.name}
              onChange={handleChange}
              placeholder={t.contactPage.namePlaceholder}
              aria-invalid={Boolean(fieldErrors.name)}
              className={`mt-1.5 w-full rounded-lg border px-3.5 py-2.5 text-sm text-ink transition-colors focus:outline-none focus:ring-2 focus:ring-orange ${
                fieldErrors.name
                  ? "border-red-500 bg-red-50/40"
                  : "border-border-subtle bg-white"
              }`}
            />
            {fieldErrors.name && (
              <p className="mt-1 text-xs font-medium text-red-700">
                {fieldErrors.name}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="enquiry-phone"
              className="block text-sm font-semibold text-navy"
            >
              {t.contactPage.phoneFieldLabel}{" "}
              <span className="text-orange">*</span>
            </label>
            <input
              id="enquiry-phone"
              name="phone"
              type="tel"
              required
              autoComplete="tel"
              value={formData.phone}
              onChange={handleChange}
              placeholder={t.contactPage.phonePlaceholder}
              aria-invalid={Boolean(fieldErrors.phone)}
              className={`mt-1.5 w-full rounded-lg border px-3.5 py-2.5 text-sm text-ink transition-colors focus:outline-none focus:ring-2 focus:ring-orange ${
                fieldErrors.phone
                  ? "border-red-500 bg-red-50/40"
                  : "border-border-subtle bg-white"
              }`}
            />
            {fieldErrors.phone && (
              <p className="mt-1 text-xs font-medium text-red-700">
                {fieldErrors.phone}
              </p>
            )}
          </div>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label
              htmlFor="enquiry-email"
              className="block text-sm font-semibold text-navy"
            >
              {t.contactPage.emailLabel}
            </label>
            <input
              id="enquiry-email"
              name="email"
              type="email"
              autoComplete="email"
              value={formData.email}
              onChange={handleChange}
              placeholder={t.contactPage.emailPlaceholder}
              aria-invalid={Boolean(fieldErrors.email)}
              className={`mt-1.5 w-full rounded-lg border px-3.5 py-2.5 text-sm text-ink transition-colors focus:outline-none focus:ring-2 focus:ring-orange ${
                fieldErrors.email
                  ? "border-red-500 bg-red-50/40"
                  : "border-border-subtle bg-white"
              }`}
            />
            {fieldErrors.email && (
              <p className="mt-1 text-xs font-medium text-red-700">
                {fieldErrors.email}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="enquiry-service"
              className="block text-sm font-semibold text-navy"
            >
              {t.contactPage.serviceLabel}{" "}
              <span className="text-orange">*</span>
            </label>
            <select
              id="enquiry-service"
              name="service"
              required
              value={formData.service}
              onChange={handleChange}
              aria-invalid={Boolean(fieldErrors.service)}
              className={`mt-1.5 w-full rounded-lg border px-3.5 py-2.5 text-sm text-ink transition-colors focus:outline-none focus:ring-2 focus:ring-orange ${
                fieldErrors.service
                  ? "border-red-500 bg-red-50/40"
                  : "border-border-subtle bg-white"
              }`}
            >
              <option value="">{t.contactPage.servicePlaceholder}</option>
              <option value="General Enquiry">
                {lang === "gu" ? "સામાન્ય પૂછપરછ" : "General Enquiry"}
              </option>
              {SERVICES.map((service) => {
                const title = service.title[lang] || service.title.en;
                return (
                  <option key={service.slug} value={service.title.en}>
                    {title}
                  </option>
                );
              })}
            </select>
            {fieldErrors.service && (
              <p className="mt-1 text-xs font-medium text-red-700">
                {fieldErrors.service}
              </p>
            )}
          </div>
        </div>

        <div>
          <label
            htmlFor="enquiry-message"
            className="block text-sm font-semibold text-navy"
          >
            {t.contactPage.messageLabel} <span className="text-orange">*</span>
          </label>
          <textarea
            id="enquiry-message"
            name="message"
            rows={4}
            required
            value={formData.message}
            onChange={handleChange}
            placeholder={t.contactPage.messagePlaceholder}
            aria-invalid={Boolean(fieldErrors.message)}
            className={`mt-1.5 w-full rounded-lg border px-3.5 py-2.5 text-sm text-ink transition-colors focus:outline-none focus:ring-2 focus:ring-orange ${
              fieldErrors.message
                ? "border-red-500 bg-red-50/40"
                : "border-border-subtle bg-white"
            }`}
          />
          {fieldErrors.message && (
            <p className="mt-1 text-xs font-medium text-red-700">
              {fieldErrors.message}
            </p>
          )}
        </div>

        <motion.button
          type="submit"
          disabled={isSubmitting}
          whileHover={isSubmitting ? undefined : { scale: 1.02 }}
          whileTap={isSubmitting ? undefined : { scale: 0.98 }}
          transition={{ duration: 0.15 }}
          className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-lg bg-orange px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-orange-hover disabled:cursor-not-allowed disabled:opacity-65 cursor-pointer sm:w-auto"
        >
          {isSubmitting ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
              <span>{t.contactPage.submittingButton}</span>
            </>
          ) : (
            <>
              <Send className="h-4 w-4" aria-hidden="true" />
              <span>{t.contactPage.submitButton}</span>
            </>
          )}
        </motion.button>
      </div>
    </form>
  );
}
