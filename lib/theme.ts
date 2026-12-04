/**
 * Palet warna satu jenjang (Preschool / SD).
 * Nilai berupa warna CSS (hex/rgb) — bisa langsung dipakai Tailwind:
 * `bg-theme`, `text-theme`, `border-theme/20`, `bg-cream/90`, dst.
 */
export type ThemeColors = {
  primary: string;
  primaryDark: string;
  primarySoft: string;
  accent: string;
  accentSoft: string;
  /** Warna teks/badge di atas latar `accent` — atur agar tetap terbaca */
  accentText: string;
  /** Warna label kecil (eyebrow) di atas latar halaman — pakai versi lebih gelap agar kontras */
  eyebrow: string;
  ink: string;
  muted: string;
  /** Warna latar halaman: body, header, dan section netral */
  page: string;
  cream: string;
  line: string;
};

/** Variabel CSS yang dibaca utility Tailwind (`bg-theme`, `text-ink`, ...). */
export type ThemeVar =
  | "primary"
  | "primaryDark"
  | "primarySoft"
  | "accent"
  | "accentSoft"
  | "accentText"
  | "eyebrow"
  | "ink"
  | "muted"
  | "page"
  | "cream"
  | "line";

export type Theme = {
  colors: ThemeColors;
  /** Kelas background hero (pola dekoratif) */
  heroClass: string;
  /** Kelas background section Visi & Misi */
  patternClass: string;
};

const varName: Record<ThemeVar, string> = {
  primary: "theme-primary",
  primaryDark: "theme-primary-dark",
  primarySoft: "theme-primary-soft",
  accent: "theme-accent",
  accentSoft: "theme-accent-soft",
  accentText: "theme-accent-text",
  eyebrow: "theme-eyebrow",
  ink: "theme-ink",
  muted: "theme-muted",
  page: "theme-page",
  cream: "theme-cream",
  line: "theme-line"
};

/** Warna harus berupa CSS color valid (hex), mis. "#702fa0". */
const declarations = (theme: Theme) =>
  (Object.keys(varName) as ThemeVar[])
    .map((key) => `--${varName[key]}:${theme.colors[key]}`)
    .join(";");

/**
 * CSS siap-inject untuk satu jenjang.
 *
 * Kenapa bukan inline style? Karena Tailwind 4 menghitung `var()` warna dari
 * scope `:root`, jadi nilai tema harus di-declare ulang lewat stylesheet.
 *
 * Dua selector:
 * - `.theme-scope` -> semua isi halaman.
 * - `body`         -> latar halaman di luar scope (overscroll, area kosong).
 *   Tanpa ini, `body` membaca variabel dari `:root` dan tetap memakai warna
 *   default karena variabel di `.theme-scope` (anak body) tidak bisa dibaca
 *   ke atas.
 */
export function themeCss(theme: Theme, selector = ".theme-scope") {
  const vars = declarations(theme);
  return `${selector}{${vars}}body{${vars}}`;
}

/**
 * Unscoped vars, untuk komponen di luar `.theme-scope`
 * (mis. overlay menu mobile yang absolute terhadap header).
 */
export function themeVars(theme: Theme): React.CSSProperties {
  const c = theme.colors;
  return {
    "--theme-primary": c.primary,
    "--theme-primary-dark": c.primaryDark,
    "--theme-primary-soft": c.primarySoft,
    "--theme-accent": c.accent,
    "--theme-accent-soft": c.accentSoft,
    "--theme-accent-text": c.accentText,
    "--theme-eyebrow": c.eyebrow,
    "--theme-ink": c.ink,
    "--theme-muted": c.muted,
    "--theme-page": c.page,
    "--theme-cream": c.cream,
    "--theme-line": c.line
  } as React.CSSProperties;
}
