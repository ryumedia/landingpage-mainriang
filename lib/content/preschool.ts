import type { SchoolContent } from "./types";

const BRAND_TAGLINE = "PLAYGROUP & TK • ISLAMIC MONTESSORI";

export const preschool: SchoolContent = {
  slug: "preschool",
  shortLabel: "Main Riang Preschool",
  brandTagline: BRAND_TAGLINE,
  logo: "/images/logo.png",

  theme: {
    colors: {
      primary: "#702fa0",
      primaryDark: "#53217a",
      primarySoft: "#f1e6fa",
      accent: "#ff9302",
      accentSoft: "#ffd9a8",
      accentText: "#28433b", // teks badge di atas oren (lama: text-ink)
      eyebrow: "#702fa0", // label kecil, kontras 6.95:1 di krem
      ink: "#28433b",
      muted: "#65746f",
      page: "#fffaf1", // latar section netral (krem, sama seperti sebelumnya)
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
    switcher: { label: "Pendidikan Dasar", href: "/sd" }
  },

  hero: {
    image: "/images/hero.jpg",
    badge: "Playgroup & TK • Islamic Montessori",
    title: "Tempat Anak Tumbuh, Belajar, dan Bermain",
    titleAccent: "Penuh Makna.",
    description:
      "Main Riang Preschool menghadirkan pengalaman belajar anak usia dini melalui pendekatan Islamic Montessori yang menumbuhkan kemandirian, karakter, kreativitas, dan kecintaan kepada Allah.",
    highlights: ["Islamic Values", "Meaningful Learning", "Montessori Approach"],
    primaryCta: { label: "Pendaftaran", href: "#pendaftaran" },
    secondaryCta: { label: "Hubungi Kami", href: "#cabang" },
    imageTopTag: "Main Riang",
    imageTopTitle: "Ruang tumbuh yang hangat",
    imageCardEmoji: "🧩",
    imageCardTitle: "Bermain Penuh Makna",
    imageFloatingEmoji: "🌱"
  },

  registration: {
    eyebrow: "Pendaftaran",
    title: "Jadilah Bagian dari",
    highlight: "Keluarga Main Riang",
    description:
      "Pilih jenis pendaftaran yang sesuai untuk memulai perjalanan belajar putra-putri Anda.",
    items: [
      {
        title: "Siswa Baru",
        description: "Daftarkan putra-putri Anda sebagai siswa baru di Main Riang Preschool.",
        icon: "UserPlus",
        url: "https://mainriang.app/siswa-baru"
      },
      {
        title: "Trial Class",
        description: "Ikuti kelas percobaan agar anak mengenal suasana belajar di Main Riang.",
        icon: "FlaskConical",
        url: "https://mainriang.app/trial-class"
      },
      {
        title: "Kelas Tematik",
        description: "Jelajahi berbagai kelas tematik seru yang memperkaya pengalaman belajar anak.",
        icon: "Palette",
        url: "https://mainriang.app/tematik"
      }
    ]
  },

  branches: {
    eyebrow: "Our Branches",
    title: "Info Lokasi dan Pricelist",
    description:
      "Pilih cabang untuk melihat informasi dan menghubungi sekolah melalui WhatsApp.",
    label: {
      selectTitle: "Pilih Cabang Main Riang",
      tablist: "Pilih cabang Main Riang",
      whatsapp: "WhatsApp",
      maps: "Lihat Peta",
      pricelist: "Pricelist"
    },
    items: [
      {
        id: "gunungBatu",
        shortName: "Gunung Batu",
        name: "Main Riang Preschool Gunung Batu",
        address: "Jl. Babakan Radio, Sukaraja, Kec. Cicendo, Kota Bandung, Jawa Barat 40175",
        whatsapp: "6285710905799",
        mapsUrl: "https://maps.app.goo.gl/aSnTgEyDJf1irViDA",
        pricelistUrl:
          "https://drive.google.com/file/d/1gcrJ5ybiYN8k6qdauJbHeTY3lv16A3s9/view?usp=sharing",
        photo: "/images/cabang-gunung-batu.jpg"
      },
      {
        id: "arcamanik",
        shortName: "Arcamanik",
        name: "Main Riang Preschool Arcamanik",
        address: "Jl. Cicukang, Cisaranten Bina Harapan, Kec. Arcamanik, Kota Bandung, Jawa Barat 40294",
        whatsapp: "6285520925820",
        mapsUrl: "https://maps.app.goo.gl/nhQPtzMfDTwDCLFq6",
        pricelistUrl:
          "https://drive.google.com/file/d/1qo1HFZEXtabm9UqtjgHuly4CA7f5aJ63/view?usp=sharing",
        photo: "/images/cabang-arcamanik.jpg"
      },
      {
        id: "cileunyi",
        shortName: "Cileunyi",
        name: "Main Riang Preschool Cileunyi",
        address:
          "Komplek Bumi Sanggar Mebel 2 Blok A 11-12, Cileunyi Kulon, Kec. Cileunyi, Kabupaten Bandung, Jawa Barat 40622",
        whatsapp: "628131274868",
        mapsUrl: "https://maps.app.goo.gl/efinqovsNzHuGPzp7",
        pricelistUrl:
          "https://drive.google.com/file/d/1pyS7kHmbbTeFFEuaeVVVWvTLIZsVpHLW/view?usp=sharing",
        photo: "/images/cabang-cileunyi.jpg"
      },
      {
        id: "setrasari",
        shortName: "Setrasari",
        name: "Main Riang Preschool Setrasari",
        address: "Jl. Terusan Karang Tineung Indah No 66 Sukajadi Kota Bandung",
        whatsapp: "628132030024",
        mapsUrl: "https://maps.app.goo.gl/6JV2JZzgiV7ZhWZN8?g_st=awb",
        pricelistUrl:
          "https://drive.google.com/file/d/1WsNG6zFxUc6IJoYTvK62kLC_hnDI9ZG0/view?usp=sharing",
        photo: "/images/cabang-setrasari.png"
      }
    ]
  },

  about: {
    eyebrow: "About Main Riang",
    title: "Tentang Main Riang",
    paragraphs: [
      "Main Riang Islamic Preschool adalah lembaga pendidikan anak usia dini yang menghadirkan pengalaman belajar penuh makna melalui harmoni iman, ilmu, dan kebaikan. Dengan pendekatan Islamic Behaviour, 5 Basic Area Montessori, dan Project Gembira Beraksi, kami mendampingi anak bertumbuh menjadi pribadi yang berkarakter, mandiri, dan cinta belajar.",
      "Didukung guru berpengalaman, lingkungan yang nyaman, serta program kreatif berbasis 7 Habits, Main Riang menjadi mitra terpercaya orang tua dalam mendampingi tumbuh kembang anak."
    ],
    cards: [
      {
        title: "Islamic Values",
        icon: "🌙",
        description:
          "Pembiasaan ibadah, akhlak mulia, dan kecintaan pada ajaran Islam sejak dini."
      },
      {
        title: "Montessori Approach",
        icon: "🧩",
        description:
          "Pembelajaran lima area Montessori yang menumbuhkan kemandirian dan konsentrasi anak."
      },
      {
        title: "Meaningful Learning",
        icon: "✏️",
        description:
          "Belajar sambil bermain melalui proyek kreatif yang bermakna dan menggembirakan."
      },
      {
        title: "Growing Independence",
        icon: "🌱",
        description:
          "Pendampingan yang membiasakan anak percaya diri dan mandiri dalam aktivitas sehari-hari."
      }
    ]
  },

  vision: {
    eyebrow: "Identity",
    title: "Visi & Misi Main Riang",
    visionLabel: "Visi",
    visionTitle: "Harmoni Iman, Ilmu, & Kebaikan",
    visionText:
      "Mengembangkan potensi insani anak secara holistik melalui keselarasan pemahaman nilai spiritual, keunggulan intelektual, dan pembentukan karakter mulia.",
    missionLabel: "Misi",
    missions: [
      "Mengembangkan potensi anak secara holistik melalui pendekatan Montessori dan nilai-nilai Islam.",
      "Menciptakan lingkungan belajar yang menyenangkan, interaktif, dan mendukung kreativitas anak.",
      "Mengembangkan kemampuan anak untuk berpikir kritis, berani berimaginasi, dan memiliki rasa ingin tahu yang tinggi.",
      "Membentuk karakter anak yang berakhlak mulia, peduli, dan menghormati perbedaan.",
      "Meningkatkan kesadaran dan kecintaan terhadap Islam."
    ]
  },

  trilogi: {
    eyebrow: "Our Philosophy",
    title: "Trilogi Main Riang",
    items: [
      {
        number: "01",
        title: "ISLAMIC BEHAVIOUR",
        description:
          "Membentuk karakter anak yang saleh, berakhlak mulia, serta menanamkan kesadaran dan kecintaan mendalam terhadap ajaran agama Islam sejak dini."
      },
      {
        number: "02",
        title: "5 AREA MONTESSORI",
        description:
          "Mengembangkan potensi anak secara holistik terstruktur berdasarkan area Practical Life, Sensorial, Language, Mathematics, dan Cultural Studies."
      },
      {
        number: "03",
        title: "GEMBIRA BERAKSI",
        description:
          "Mengasah kreativitas, imajinasi, kemandirian, serta kecerdasan sosial-emosional melalui ekspresi seni, prakarya, musik, dan gerak aktif."
      }
    ]
  },

  approaches: [
    {
      icon: "Heart",
      title: "Islamic Behaviour",
      description:
        "Kurikulum dirancang untuk membiasakan anak bersikap jujur, sabar, amanah, serta memiliki rasa persaudaraan yang tinggi terhadap sesama teman. -Setiap anak terlahir hebat tergantung bagaimana lingkungannya membentuknya-.",
      details: [
        "Pembiasaan Praktik Ibadah",
        "Hafalan Surat Pendek & Doa",
        "Metode Belajar IQRO",
        "Sirah Nabawiyah"
      ],
      image: "/images/approach-islamic-behaviour.jpg"
    },
    {
      icon: "Brain",
      title: "5 Area Montessori",
      description:
        "Pembelajaran melalui lima area Montessori yang menumbuhkan kemandirian, konsentrasi, dan kecintaan belajar.",
      details: [
        "Practical Life : Membantu anak mengembangkan keterampilan hidup sehari-hari dan kemandirian melalui aktivitas praktis.",
        "Sensorial : Membantu anak mengembangkan kemampuan indra, fokus, dan pengamatan.",
        "Language : Membantu anak mengembangkan kemampuan bahasa, komunikasi, dan ekspresi.",
        "Mathematics : Membantu anak mengembangkan kemampuan berhitung, logika, dan pemecahan masalah.",
        "Cultural : Membantu anak mengenal lingkungan, budaya, dan kehidupan sosial."
      ],
      image: "/images/approach-5-area-montessori.jpg"
    },
    {
      icon: "Lightbulb",
      title: "Gembira Beraksi",
      description:
        "Proyek kreatif dan kegiatan bermakna yang membuat anak belajar sambil bermain dengan gembira dan percaya diri.",
      details: [
        "Pengembangan Motorik & Kognitif",
        "Kreativitas Tanpa Batas",
        "Gerak & Musik",
        "Keterampilan Sosial"
      ],
      image: "/images/approach-gembira-beraksi.jpg"
    }
  ],

  programs: {
    eyebrow: "Learning Journey",
    title: "School Program",
    items: [
      {
        title: "Daycare Class",
        description:
          "Program untuk anak mulai usia 2-6 tahun dan bisa terintegrasi dengan Playgroup dan TK.",
        items: [
          "CCTV",
          "Water Heater",
          "Mainan Edukatif",
          "Kamar Nyaman dan Bersih",
          "Fullday: 08.00 -17.00",
          "Halfday: 08.00 - 13.00 atau 12.00 - 17.00"
        ]
      },
      {
        title: "Playgroup Class",
        description:
          "Program untuk anak mulai usia 2-4 tahun dan tersedia kelas pagi (08.00-09.30) dan siang (10.30-12.00).",
        items: [
          "PG 1: Setiap Jumat (pagi)",
          "PG 2: Senin dan Rabu (pagi atau siang)",
          "PG 2: Selasa dan Kamis (pagi atau siang)",
          "PG 3 : Senin, Rabu, dan Jum'at (pagi)",
          "PG 3 : Selasa, Kamis dan Jum'at (pagi)",
          "PG 5 : Senin - Jum'at (pagi)"
        ]
      },
      {
        title: "TK Class",
        description:
          "Program 2 Kelas (TK A dan TK B) untuk anak mulai usia 4-6 tahun dan hanya tersedia kelas pagi (08.00-11.00).",
        items: [
          "5 Hari (Senin - Jum'at)",
          "Mainan Edukatif Montessori",
          "Disediakan Media Pembelajaran",
          "CCTV",
          "Semester Program",
          "Annual Program"
        ]
      }
    ]
  },

  reasons: {
    eyebrow: "Why Main Riang?",
    title: "Mengapa Main Riang?",
    items: [
      {
        icon: "Sparkles",
        title: "Islamic Montessori",
        text: "Belajar dengan pendekatan Montessori yang dipadukan dengan nilai-nilai Islam."
      },
      {
        icon: "Heart",
        title: "Child-Centered Learning",
        text: "Anak mendapatkan ruang untuk belajar sesuai tahap perkembangan dan kebutuhannya."
      },
      {
        icon: "Star",
        title: "Character Building",
        text: "Membangun kebiasaan baik, adab, kemandirian, dan tanggung jawab."
      },
      {
        icon: "Smile",
        title: "Happy Learning",
        text: "Menciptakan pengalaman belajar yang menyenangkan dan bermakna."
      },
      {
        icon: "Heart",
        title: "Safe & Caring Environment",
        text: "Lingkungan yang hangat dan mendukung anak."
      },
      {
        icon: "Users",
        title: "School Readiness",
        text: "Menyiapkan anak untuk kesiapan belajar di jenjang Sekolah Dasar."
      }
    ]
  },

  testimonials: {
    eyebrow: "Testimoni",
    title: "Kata Orang Tua Main Riang",
    description:
      "Cerita dan pengalaman orang tua yang telah mempercayakan putra-putrinya tumbuh dan belajar di Main Riang.",
    items: [
      {
        photo: "/images/momwindi.webp",
        parentName: "Mom Windi",
        childName: "Mema",
        message:
          "Setelah sharing dengan teman. Saya memutuskan untuk mendaftarkan Alkeema ke Mainriang. Guru gurunya baik banget. Kegiatan yang dilakukan berdasarkan assesment Psikolog."
      },
      {
        photo: "/images/momnadhifa.webp",
        parentName: "Mom Nadhifa",
        childName: "Arrasya",
        message:
          "Alhamdulillah, Happy anaknya. Hari pertama sudah bisa langsung ditinggal karena banyak kegiatan. Malah seneng dianya.. he.. he.."
      },
      {
        photo: "/images/momnurul.webp",
        parentName: "Mom Nurul",
        childName: "Abim",
        message:
          "So far, aku sebagai orang tua merasa puas, karena kita difasilitasi konsultasi dengan Psikolog untuk mengetahui tumbuh kembang anak dan ini murni fokus di Montessori ya..."
      }
    ]
  },

  gallery: {
    eyebrow: "School Experience",
    title: "Momen Belajar di Main Riang",
    items: [
      { title: "Montessori Activity", photo: "/images/montessori.jpg" },
      { title: "Outdoor Activity", photo: "/images/outdoor2.jpeg" },
      { title: "Islamic Activity", photo: "/images/pray.jpg" },
      { title: "Art & Creativity", photo: "/images/art.jpg" },
      { title: "Practical Life", photo: "/images/practical-life.jpg" },
      { title: "Classroom", photo: "/images/classroom.jpg" },
      { title: "Playground", photo: "/images/playground.jpeg" },
      { title: "Daycare", photo: "/images/outdoor.jpg" }
    ]
  },

  contact: {
    badge: "Let's Connect",
    title: "Yuk, Kenali Dunia Belajar Main Riang",
    description:
      "Temukan lingkungan belajar yang membantu anak tumbuh mandiri, percaya diri, berkarakter, dan bahagia.",
    primaryCta: { label: "Pilih Cabang", href: "#cabang" },
    secondaryCta: { label: "Konsultasi via WhatsApp", href: "#cabang" }
  },

  footer: {
    brandTitle: "MAIN RIANG PRESCHOOL",
    brandSubtitle: BRAND_TAGLINE,
    tagline: "Tempat anak tumbuh, belajar, dan bermain dengan bahagia.",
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
    branchNames: ["Gunung Batu", "Arcamanik", "Cileunyi"],
    copyright: "Main Riang Preschool. All Rights Reserved."
  },

  float: {
    registrationLabel: "Daftar",
    whatsappLabel: "WhatsApp"
  }
};
