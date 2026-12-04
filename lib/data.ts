/**
 * @deprecated Data sudah dipindah ke `lib/content/`.
 * - KONTEN PRESCHOOL -> lib/content/preschool.ts
 * - KONTEN SD        -> lib/content/sd.ts
 * - Tipe & helper    -> lib/content/types.ts
 *
 * File ini hanya diteruskan agar import lama tidak langsung error,
 * silakan hapus setelah dipastikan tidak ada yang memakainya.
 */
export { preschool, sd, schools } from "./content/index";
export { whatsappUrl } from "./content/types";
export type { SchoolContent, Branch } from "./content/index";
