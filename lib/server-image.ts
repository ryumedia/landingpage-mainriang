import { existsSync } from "fs";
import { join } from "path";
import { isUsableImage } from "./assets";

/**
 * Cek apakah file gambar (path mulai "/") benar-benar ada di public/.
 * Server-only: jangan diimpor dari komponen "use client".
 */
export function publicFileExists(src: string) {
  if (!isUsableImage(src) || !src.startsWith("/")) return false;
  const relative = src.replace(/^\//, "");
  return existsSync(join(process.cwd(), "public", relative));
}
