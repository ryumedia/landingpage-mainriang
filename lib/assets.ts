/**
 * Helper ringan (aman dipakai di client & server).
 */

/** Placeholder bila sebuah konten belum diisi: "[ISI ...]" / "[ISI-URL-...]" */
export function isPlaceholder(value: string) {
  return !value || value.includes("[");
}

/** Batas aman agar browser tidak crash pada path yang belum diisi. */
export function isUsableImage(src: string) {
  if (isPlaceholder(src)) return false;
  return src.startsWith("/") || /^https?:\/\//.test(src);
}
