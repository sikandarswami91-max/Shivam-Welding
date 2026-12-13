import GalleryClient from "@/components/sections/GalleryClient";

export const metadata = {
  title: "Work Gallery",
  description:
    "View fabrication categories including welding work, gates, railings, grills, doors, and industrial steel structures by SHIVAM FABRICATIN in Gujarat, India.",
  alternates: {
    canonical: "/gallery",
  },
};

export default function GalleryPage() {
  return <GalleryClient />;
}
