import ContactClient from "@/components/sections/ContactClient";

export const metadata = {
  title: "Contact Us",
  description:
    "Contact SHIVAM FABRICATIN in Gujarat, India. Call or WhatsApp 7388830745 or submit an enquiry for welding, gates, grills, railings, and industrial steel fabrication.",
  alternates: {
    canonical: "/contact",
  },
};

export default async function ContactPage({ searchParams }) {
  const resolved = await searchParams;
  const defaultService =
    typeof resolved?.service === "string" ? resolved.service : "";

  return <ContactClient defaultService={defaultService} />;
}
