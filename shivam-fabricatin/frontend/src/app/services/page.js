import ServicesClient from "@/components/sections/ServicesClient";

export const metadata = {
  title: "Welding & Fabrication Services",
  description:
    "Explore 15 welding and metal fabrication services by SHIVAM FABRICATIN in Gujarat, India including main gates, sliding gates, doors, railings, grills, metal roofing sheets, vehicle metal body repair, and steel sheds.",
  alternates: {
    canonical: "/services",
  },
};

export default function ServicesPage() {
  return <ServicesClient />;
}
