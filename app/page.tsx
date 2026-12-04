import type { Metadata } from "next";
import SchoolLanding from "@/components/SchoolLanding";
import { preschool } from "@/lib/content/preschool";
import { buildMetadata } from "@/lib/content/metadata";

export const metadata: Metadata = buildMetadata(preschool, {
  title: "Main Riang Preschool",
  description:
    "Main Riang Preschool — tempat anak tumbuh, belajar, dan bermain dengan bahagia melalui pendekatan Islamic Montessori.",
  canonical: "/",
  keywords: [
    "Preschool Bandung",
    "Playgroup Bandung",
    "TK Bandung",
    "Islamic Montessori Bandung",
    "Preschool Cileunyi",
    "TK Cileunyi",
    "Playgroup Cileunyi",
    "Preschool Arcamanik",
    "Preschool Gunung Batu"
  ]
});

export default function Home() {
  return <SchoolLanding content={preschool} />;
}
