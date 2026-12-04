import type { Theme } from "../theme";

/** Nama ikon lucide yang boleh dipakai di konten. */
export type IconName = "Heart" | "Brain" | "Lightbulb" | "Sparkles" | "Smile" | "Star" | "Users";

export type Branch = {
  id: string;
  shortName: string;
  name: string;
  address: string;
  whatsapp: string;
  mapsUrl: string;
  /** Kosongkan dengan "[...]" bila pricelist belum tersedia */
  pricelistUrl: string;
  photo: string;
};

export type Registration = {
  title: string;
  description: string;
  icon: "UserPlus" | "FlaskConical" | "Palette";
  url: string;
};

export type SchoolProgram = {
  title: string;
  description: string;
  items: string[];
};

export type Testimonial = {
  photo: string;
  parentName: string;
  childName: string;
  message: string;
};

export type TrilogiItem = {
  number: string;
  title: string;
  description: string;
};

export type CoreApproach = {
  icon: IconName;
  title: string;
  description: string;
  details: string[];
  image: string;
};

export type GalleryItem = {
  title: string;
  photo: string;
};

export type ReasonItem = {
  icon: IconName;
  title: string;
  text: string;
};

export type AboutCard = {
  title: string;
  icon: string;
  description: string;
};

export type SectionHeading = {
  eyebrow: string;
  title: string;
  description?: string;
};

/** Semua konten yang berbeda antar jenjang */
export type SchoolContent = {
  slug: string;
  /** Dipakai untuk metadata & teks alt */
  shortLabel: string;
  brandTagline: string;
  logo: string;
  theme: Theme;

  navbar: {
    links: { label: string; href: string }[];
    ctaLabel: string;
    ctaHref: string;
    /** Tautan ke jenjang lain, mis. Preschool <-> SD */
    switcher: { label: string; href: string };
  };

  hero: {
    image: string;
    badge: string;
    title: string;
    titleAccent: string;
    description: string;
    highlights: string[];
    primaryCta: { label: string; href: string };
    secondaryCta: { label: string; href: string };
    imageTopTag: string;
    imageTopTitle: string;
    imageCardEmoji: string;
    imageCardTitle: string;
    imageFloatingEmoji: string;
  };

  registration: SectionHeading & {
    highlight: string;
    items: Registration[];
  };

  branches: SectionHeading & {
    items: Branch[];
    label: {
      selectTitle: string;
      tablist: string;
      whatsapp: string;
      maps: string;
      pricelist: string;
    };
  };

  about: {
    eyebrow: string;
    title: string;
    paragraphs: string[];
    cards: AboutCard[];
  };

  vision: {
    eyebrow: string;
    title: string;
    visionLabel: string;
    visionTitle: string;
    visionText: string;
    missionLabel: string;
    missions: string[];
  };

  trilogi: SectionHeading & {
    items: TrilogiItem[];
  };

  approaches: CoreApproach[];

  programs: SectionHeading & {
    items: SchoolProgram[];
  };

  reasons: SectionHeading & {
    items: ReasonItem[];
  };

  testimonials: SectionHeading & {
    items: Testimonial[];
  };

  gallery: SectionHeading & {
    items: GalleryItem[];
  };

  contact: {
    badge: string;
    title: string;
    description: string;
    primaryCta: { label: string; href: string };
    secondaryCta: { label: string; href: string };
  };

  footer: {
    brandTitle: string;
    brandSubtitle: string;
    tagline: string;
    quickLinksTitle: string;
    quickLinks: { label: string; href: string }[];
    branchesTitle: string;
    branchNames: string[];
    copyright: string;
  };

  float: {
    registrationLabel: string;
    whatsappLabel: string;
  };
};

export function whatsappUrl(branch: Branch, schoolName: string) {
  const number = branch.whatsapp.replace(/\D/g, "");
  if (!number || branch.whatsapp.includes("[")) return "#";
  const message = encodeURIComponent(
    `Assalamu'alaikum, saya ingin mendapatkan informasi pendaftaran ${schoolName} Cabang ${branch.shortName}.`
  );
  return `https://wa.me/${number}?text=${message}`;
}
