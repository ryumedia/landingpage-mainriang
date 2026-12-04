import type { Metadata } from "next";
import SchoolLanding from "@/components/SchoolLanding";
import { sd } from "@/lib/content/sd";
import { buildMetadata } from "@/lib/content/metadata";

export const metadata: Metadata = buildMetadata(sd, {
  title: "Pendidikan Dasar Main Riang",
  description:
    "Main Riang Pendidikan Dasar — jenjang Sekolah Dasar dengan lingkungan belajar Islamic Montessori yang menumbuhkan ilmu, akhlak, dan kemandirian.",
  canonical: "/sd",
  keywords: [
    "SD Islam Bandung",
    "Sekolah Dasar Islam Bandung",
    "SD Islamic Montessori",
    "Pendidikan Dasar Main Riang"
  ]
});

export default function PendidikanDasar() {
  return <SchoolLanding content={sd} />;
}
