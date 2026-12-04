import type { SchoolContent } from "./types";

/**
 * KONTEN PENDIDIKAN DASAR MAIN RIANG
 * ------------------------------------------------------------
 * Semua teks/gambar/warna yang berbeda dari Preschool cukup
 * diubah di file ini. Bagian bertanda [ISI ...] adalah
 * placeholder yang perlu dilengkapi.
 *
 * Gambar SD sebaiknya disimpan di: public/images/sd/
 */
export const sd: SchoolContent = {
  slug: "sd",
  shortLabel: "Main Riang Pendidikan Dasar",
  brandTagline: "PENDIDIKAN DASAR • ISLAMIC MONTESSORI",
  logo: "/images/logo.png",

  // ── TEMA WARNA ────────────────────────────────────────────────
  // Palet SD adalah KEBALIKAN dari Preschool: peran primary dan accent
  // ditukar. Efeknya:
  //   Preschool: primary ungu (#702fa0), accent oren (#ff9302)
  //   SD       : primary oren (#b35f00), accent ungu (#702fa0)
  // Jadi tombol utama, badge, dan navbar yang di Preschool ungu,
  // di SD menjadi oren — dan sebaliknya.
  theme: {
    colors: {
      primary: "#b35f00", // oren (di Preschool: accent)
      primaryDark: "#8f4b00", // oren tua, untuk hover
      primarySoft: "#f1e6fa", // ungu muda — latar section halaman SD (theme-primary-soft)
      accent: "#702fa0", // ungu (di Preschool: primary)
      accentText: "#ffffff", // teks/badge di atas ungu
      eyebrow: "#8f4b00", // oren tua, kontras 4.4:1 di atas lavender
      ink: "#28433b",
      muted: "#62615c", // abu hangat netral (tanpa tint hijau) agar serasi di lavender
      // `page` = warna latar halaman (body, header, section netral).
      // SD memakai ungu muda; teks tetap terbaca karena `ink` gelap (8.9:1).
      page: "#f1e6fa",
      accentSoft: "#dcc4f2", // ungu lebih tua dari latar — agar tetap terlihat di atas lavender
      // Kartu tetap krem agar latar ungu tidak memburamkan isi kartu
      cream: "#fffaf1",
      line: "#e7e5dc"
    },
    heroClass: "soft-grid",
    patternClass: "islamic-pattern"
  },

  navbar: {
    links: [
      { label: "About", href: "#about" },
      { label: "Visi & Misi", href: "#visi-misi" },
      { label: "Trilogi", href: "#trilogi" },
      { label: "School Program", href: "#school-program" },
      { label: "Cabang", href: "#cabang" },
      { label: "Contact", href: "#contact" }
    ],
    ctaLabel: "Hubungi Kami",
    ctaHref: "#contact",
    switcher: { label: "Preschool", href: "/" }
  },

  hero: {
    image: "/images/sd/hero.jpg",
    badge: "Sekolah Dasar • Islamic Montessori",
    title: "Fondasi Ilmu dan Akhlak untuk Masa Depan",
    titleAccent: "yang Gemilang.",
    description:
      "[ISI] Main Riang Pendidikan Dasar mendampingi anak usia sekolah dasar untuk bertumbuh menjadi pribadi yang cakap, berakhlak mulia, dan cinta belajar melalui pendekatan yang berkesinambungan dengan Preschool.",
    highlights: ["Islamic Values", "Academic Excellence", "Character Building"],
    primaryCta: { label: "Pendaftaran", href: "#pendaftaran" },
    secondaryCta: { label: "Hubungi Kami", href: "#cabang" },
    imageTopTag: "Main Riang SD",
    imageTopTitle: "Ruang belajar yang bermakna",
    imageCardEmoji: "📚",
    imageCardTitle: "Belajar dengan Arah",
    imageFloatingEmoji: "🎓"
  },

  registration: {
    eyebrow: "Pendaftaran",
    title: "Jadilah Bagian dari",
    highlight: "Keluarga Main Riang SD",
    description:
      "Pilih jenis pendaftaran yang sesuai untuk memulai perjalanan belajar putra-putri Anda di jenjang Sekolah Dasar.",
    items: [
      {
        title: "Siswa Baru",
        description: "[ISI] Daftarkan putra-putri Anda sebagai siswa baru Main Riang Pendidikan Dasar.",
        icon: "UserPlus",
        url: "https://mainriang.app/siswa-baru"
      },
      {
        title: "Trial Class",
        description: "[ISI] Ikuti kelas percobaan agar anak mengenal suasana belajar di Main Riang SD.",
        icon: "FlaskConical",
        url: "[ISI-URL-TRIAL-SD]"
      },
      {
        title: "Kelas Tematik",
        description: "[ISI] Jelajahi berbagai kelas tematik seru yang memperkaya pengalaman belajar anak.",
        icon: "Palette",
        url: "[ISI-URL-TEMATIK-SD]"
      }
    ]
  },

  branches: {
    eyebrow: "Our Branches",
    title: "Info Lokasi dan Pricelist",
    description:
      "Pilih cabang yang menyediakan jenjang Pendidikan Dasar untuk melihat informasi dan menghubungi sekolah melalui WhatsApp.",
    label: {
      selectTitle: "Pilih Cabang Main Riang SD",
      tablist: "Pilih cabang Main Riang SD",
      whatsapp: "WhatsApp",
      maps: "Lihat Peta",
      pricelist: "Pricelist"
    },
    items: [
      {
        id: "sd-utama",
        shortName: "Cabang SD",
        name: "[ISI] Main Riang Pendidikan Dasar",
        address: "[ISI] Alamat cabang Pendidikan Dasar",
        whatsapp: "[ISI-NO-WA-SD]",
        mapsUrl: "[ISI-MAPS-URL-SD]",
        pricelistUrl: "[ISI-PRICELIST-SD]",
        photo: "/images/sd/cabang.jpg"
      }
    ]
  },

  about: {
    eyebrow: "About Main Riang SD",
    title: "Tentang Main Riang Pendidikan Dasar",
    paragraphs: [
      "[ISI] Main Riang Pendidikan Dasar adalah kelanjutan perjalanan belajar anak setelah jenjang Preschool, dengan kurikulum yang memadukan keunggulan akademik dan pembinaan akhlak.",
      "[ISI] Deskripsi singkat tentang lingkungan belajar, pendampingan guru, dan program pendukung di jenjang Sekolah Dasar."
    ],
    cards: [
      {
        title: "Islamic Values",
        icon: "🌙",
        description: "[ISI] Pembiasaan ibadah dan adab dalam keseharian sekolah."
      },
      {
        title: "Academic Excellence",
        icon: "📘",
        description: "[ISI] Pembelajaran yang menumbuhkan kemampuan literasi, numerasi, dan berpikir kritis."
      },
      {
        title: "Character & Leadership",
        icon: "🌟",
        description: "[ISI] Pembinaan karakter, kemandirian, dan jiwa kepemimpinan."
      },
      {
        title: "Meaningful Learning",
        icon: "🔎",
        description: "[ISI] Belajar melalui proyek dan pengalaman nyata yang bermakna."
      }
    ]
  },

  vision: {
    eyebrow: "Identity",
    title: "Visi & Misi Main Riang SD",
    visionLabel: "Visi",
    visionTitle: "[ISI] Visi Pendidikan Dasar",
    visionText: "[ISI] Visi Main Riang Pendidikan Dasar.",
    missionLabel: "Misi",
    missions: [
      "[ISI] Misi pertama Pendidikan Dasar Main Riang.",
      "[ISI] Misi kedua Pendidikan Dasar Main Riang.",
      "[ISI] Misi ketiga Pendidikan Dasar Main Riang.",
      "[ISI] Misi keempat Pendidikan Dasar Main Riang.",
      "[ISI] Misi kelima Pendidikan Dasar Main Riang."
    ]
  },

  trilogi: {
    eyebrow: "Our Philosophy",
    title: "Trilogi Main Riang SD",
    items: [
      {
        number: "01",
        title: "[ISI] PILAR PERTAMA",
        description: "[ISI] Penjelasan pilar pertama trilogi Pendidikan Dasar."
      },
      {
        number: "02",
        title: "[ISI] PILAR KEDUA",
        description: "[ISI] Penjelasan pilar kedua trilogi Pendidikan Dasar."
      },
      {
        number: "03",
        title: "[ISI] PILAR KETIGA",
        description: "[ISI] Penjelasan pilar ketiga trilogi Pendidikan Dasar."
      }
    ]
  },

  approaches: [
    {
      icon: "Heart",
      title: "[ISI] Pendekatan 1",
      description: "[ISI] Deskripsi pendekatan pertama Pendidikan Dasar.",
      details: ["[ISI] Detail 1", "[ISI] Detail 2", "[ISI] Detail 3"],
      image: "/images/sd/approach-1.jpg"
    },
    {
      icon: "Brain",
      title: "[ISI] Pendekatan 2",
      description: "[ISI] Deskripsi pendekatan kedua Pendidikan Dasar.",
      details: ["[ISI] Detail 1", "[ISI] Detail 2", "[ISI] Detail 3"],
      image: "/images/sd/approach-2.jpg"
    },
    {
      icon: "Lightbulb",
      title: "[ISI] Pendekatan 3",
      description: "[ISI] Deskripsi pendekatan ketiga Pendidikan Dasar.",
      details: ["[ISI] Detail 1", "[ISI] Detail 2", "[ISI] Detail 3"],
      image: "/images/sd/approach-3.jpg"
    }
  ],

  programs: {
    eyebrow: "Learning Journey",
    title: "School Program",
    items: [
      {
        title: "[ISI] Program 1",
        description: "[ISI] Deskripsi program pertama Pendidikan Dasar.",
        items: ["[ISI] Poin 1", "[ISI] Poin 2", "[ISI] Poin 3"]
      },
      {
        title: "[ISI] Program 2",
        description: "[ISI] Deskripsi program kedua Pendidikan Dasar.",
        items: ["[ISI] Poin 1", "[ISI] Poin 2", "[ISI] Poin 3"]
      },
      {
        title: "[ISI] Program 3",
        description: "[ISI] Deskripsi program ketiga Pendidikan Dasar.",
        items: ["[ISI] Poin 1", "[ISI] Poin 2", "[ISI] Poin 3"]
      }
    ]
  },

  reasons: {
    eyebrow: "Why Main Riang SD?",
    title: "Mengapa Main Riang SD?",
    items: [
      {
        icon: "Sparkles",
        title: "Islamic Environment",
        text: "[ISI] Lingkungan belajar yang islami dan suportif."
      },
      {
        icon: "Heart",
        title: "Student-Centered Learning",
        text: "[ISI] Anak belajar sesuai potensi dan kebutuhannya."
      },
      {
        icon: "Star",
        title: "Character Building",
        text: "[ISI] Pembinaan adab, kemandirian, dan tanggung jawab."
      },
      {
        icon: "Smile",
        title: "Joyful Learning",
        text: "[ISI] Pengalaman belajar yang menyenangkan dan bermakna."
      },
      {
        icon: "Users",
        title: "Safe & Caring Environment",
        text: "[ISI] Lingkungan yang aman dan penuh perhatian."
      },
      {
        icon: "Lightbulb",
        title: "Future Ready",
        text: "[ISI] Menyiapkan bekal akademik dan keterampilan untuk jenjang berikutnya."
      }
    ]
  },

  testimonials: {
    eyebrow: "Testimoni",
    title: "Kata Orang Tua Main Riang SD",
    description: "[ISI] Cerita orang tua siswa Pendidikan Dasar Main Riang.",
    items: [
      {
        photo: "[ISI-FOTO]",
        parentName: "[ISI] Nama Orang Tua",
        childName: "[ISI] Nama Anak",
        message: "[ISI] Testimoni pertama."
      },
      {
        photo: "[ISI-FOTO]",
        parentName: "[ISI] Nama Orang Tua",
        childName: "[ISI] Nama Anak",
        message: "[ISI] Testimoni kedua."
      },
      {
        photo: "[ISI-FOTO]",
        parentName: "[ISI] Nama Orang Tua",
        childName: "[ISI] Nama Anak",
        message: "[ISI] Testimoni ketiga."
      }
    ]
  },

  gallery: {
    eyebrow: "School Experience",
    title: "Momen Belajar di Main Riang SD",
    items: [
      { title: "[ISI] Kegiatan 1", photo: "/images/sd/gallery-1.jpg" },
      { title: "[ISI] Kegiatan 2", photo: "/images/sd/gallery-2.jpg" },
      { title: "[ISI] Kegiatan 3", photo: "/images/sd/gallery-3.jpg" },
      { title: "[ISI] Kegiatan 4", photo: "/images/sd/gallery-4.jpg" },
      { title: "[ISI] Kegiatan 5", photo: "/images/sd/gallery-5.jpg" },
      { title: "[ISI] Kegiatan 6", photo: "/images/sd/gallery-6.jpg" }
    ]
  },

  contact: {
    badge: "Let's Connect",
    title: "Yuk, Kenali Dunia Belajar Main Riang SD",
    description:
      "Temukan lingkungan belajar yang membantu anak tumbuh cakap, berkarakter, dan bahagia di jenjang Sekolah Dasar.",
    primaryCta: { label: "Pilih Cabang", href: "#cabang" },
    secondaryCta: { label: "Konsultasi via WhatsApp", href: "#cabang" }
  },

  footer: {
    brandTitle: "MAIN RIANG PENDIDIKAN DASAR",
    brandSubtitle: "SEKOLAH DASAR • ISLAMIC MONTESSORI",
    tagline: "Fondasi ilmu dan akhlak untuk masa depan yang gemilang.",
    quickLinksTitle: "Quick Links",
    quickLinks: [
      { label: "About", href: "#about" },
      { label: "Visi & Misi", href: "#visi-misi" },
      { label: "Trilogi", href: "#trilogi" },
      { label: "School Program", href: "#school-program" },
      { label: "Pendaftaran", href: "#pendaftaran" },
      { label: "Cabang", href: "#cabang" }
    ],
    branchesTitle: "Cabang",
    branchNames: ["[ISI] Cabang SD"],
    copyright: "Main Riang Pendidikan Dasar. All Rights Reserved."
  },

  float: {
    registrationLabel: "Daftar",
    whatsappLabel: "WhatsApp"
  }
};
