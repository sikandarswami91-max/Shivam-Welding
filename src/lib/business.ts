const DEFAULT_GOOGLE_MAPS_EMBED_URL =
  "https://www.google.com/maps/embed?pb=!1m17!1m12!1m3!1d3667.599573232806!2d69.90732597531888!3d23.18481037906008!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m2!1m1!2zMjPCsDExJzA1LjMiTiA2OcKwNTQnMzUuNiJF!5e0!3m2!1sen!2sin!4v1797098659598!5m2!1sen!2sin";

export const BUSINESS_INFO = {
  name: "SHIVAM FABRICATIN",
  location: "Gujarat, India",
  phoneDisplay: "7388830745",
  phoneHref: "tel:+917388830745",
  whatsappNumber: "917388830745",
  whatsappBaseUrl: "https://wa.me/917388830745",
  googleMapsEmbedUrl:
    import.meta.env.VITE_GOOGLE_MAPS_EMBED_URL || DEFAULT_GOOGLE_MAPS_EMBED_URL,
  googleMapsUrl:
    "https://www.google.com/maps/search/?api=1&query=23.18481037906008,69.90732597531888",
};

export function getWhatsAppUrl(customMessage?: string): string {
  const defaultMsg =
    "Hello SHIVAM FABRICATIN, I would like to enquire about welding and metal fabrication work.";
  const text = encodeURIComponent(customMessage || defaultMsg);
  return `${BUSINESS_INFO.whatsappBaseUrl}?text=${text}`;
}

export function getServiceWhatsAppUrl(serviceTitle: string): string {
  return getWhatsAppUrl(
    `Hello SHIVAM FABRICATIN, I would like to enquire about "${serviceTitle}" service.`
  );
}

export function getProductWhatsAppUrl(
  productName: string,
  categoryName?: string
): string {
  const categoryPart = categoryName ? ` (${categoryName})` : "";
  return getWhatsAppUrl(
    `Hello SHIVAM FABRICATIN, I would like details and a quotation for "${productName}"${categoryPart}.`
  );
}

export interface EnquiryPayload {
  name: string;
  phone: string;
  email: string;
  service: string;
  message: string;
}

export async function submitEnquiry(payload: EnquiryPayload) {
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), 15000);

  try {
    const response = await fetch("/api/enquiries", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
      signal: controller.signal,
    });

    let data: { message?: string; errors?: Record<string, string> } | null =
      null;
    try {
      data = await response.json();
    } catch {
      data = null;
    }

    if (!response.ok) {
      const error = new Error(
        data?.message ||
          "Unable to send your enquiry right now. Please try again."
      ) as Error & {
        status?: number;
        fieldErrors?: Record<string, string> | null;
      };
      error.status = response.status;
      error.fieldErrors = data?.errors || null;
      throw error;
    }

    return data;
  } catch (err) {
    if (err instanceof Error && err.name === "AbortError") {
      throw new Error(
        "The request timed out. Please check your connection or call 7388830745."
      );
    }
    throw err;
  } finally {
    clearTimeout(timeoutId);
  }
}
