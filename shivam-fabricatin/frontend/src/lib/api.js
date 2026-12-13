import { BUSINESS_INFO } from "./constants";

export async function submitEnquiry(payload) {
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), 15000);

  try {
    const apiBase = BUSINESS_INFO.apiUrl.replace(/\/+$/, "");
    const response = await fetch(`${apiBase}/api/enquiries`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(payload),
      signal: controller.signal,
    });

    let data = null;
    try {
      data = await response.json();
    } catch {
      data = null;
    }

    if (!response.ok) {
      const error = new Error(
        data?.message || "Unable to send your enquiry right now. Please try again."
      );
      error.status = response.status;
      error.fieldErrors = data?.errors || null;
      throw error;
    }

    return data;
  } catch (err) {
    if (err.name === "AbortError") {
      throw new Error(
        "The request timed out. Please check your connection or call 7388830745."
      );
    }
    throw err;
  } finally {
    clearTimeout(timeoutId);
  }
}
