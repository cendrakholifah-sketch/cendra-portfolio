export type Locale = "id" | "en";

export interface LocalizedText {
  id: string;
  en: string;
}

export interface ProjectItem {
  id: string;
  code: string;
  title: string;
  category: "web" | "systems" | "design";
  year: string;
  status: LocalizedText;
  role: LocalizedText;
  summary: LocalizedText;
  challenge: LocalizedText;
  solution: LocalizedText;
  impact: LocalizedText;
  stack: string[];
  liveUrl?: string;
  repoUrl?: string;
  featured?: boolean;
}

export interface ExperienceItem {
  id: string;
  period: string;
  role: LocalizedText;
  company: string;
  location: string;
  type: LocalizedText;
  description: LocalizedText;
  highlights: {
    id: string[];
    en: string[];
  };
  stack: string[];
}

export interface SocialLink {
  name: string;
  handle: string;
  url: string;
}

export const portfolioData = {
  identity: {
    name: "Cendra Kholifah Nuryadin",
    monogram: "CKN.",
    handle: "@cendrakn_",
    avatarPath: "/Avatar.jpeg?v=2",
    role: {
      id: "Information Systems Student & Web Builder",
      en: "Information Systems Student & Web Builder",
    },
    headline: {
      id: "Membangun sistem informasi & web yang",
      en: "Building information systems & web with",
    },
    headlineItalic: {
      id: "rapi, fungsional, dan mudah dipahami.",
      en: "clarity, function, and precision.",
    },
    tagline: {
      id: "Mahasiswa Sistem Informasi (JTIK — Politeknik Negeri Subang) yang berfokus pada pengembangan web modern, perancangan sistem informasi, dan desain antarmuka yang nyaman digunakan semua kalangan.",
      en: "Information Systems student (JTIK — Politeknik Negeri Subang) focused on modern web development, information systems architecture, and human-friendly interface design.",
    },
    availability: {
      available: true,
      label: {
        id: "TERBUKA UNTUK KOLABORASI",
        en: "OPEN FOR COLLABORATION",
      },
    },
    location: "Subang, Jawa Barat (UTC+7)",
    coordinates: "6.5715° S, 107.7587° E",
  },

  biodata: {
    sectionTitle: {
      id: "Profil & Biodata",
      en: "Profile & Dossier",
    },
    bioParagraphs: {
      id: [
        "Saya Cendra Kholifah Nuryadin, mahasiswa jurusan Teknologi Informasi dan Komputer (Program Studi Sistem Informasi) di Politeknik Negeri Subang. Saya tertarik menjembatani kebutuhan bisnis dan pengguna awam dengan sistem digital yang terstruktur.",
        "Mulai dari perancangan diagram sistem (Use Case, Class, Sequence, DAD), desain UI/UX di Figma & HTML prototype, hingga implementasi aplikasi web menggunakan Astro, Svelte, Next.js, PHP, dan .NET.",
      ],
      en: [
        "I'm Cendra Kholifah Nuryadin, an Information Systems student at Politeknik Negeri Subang (JTIK). I focus on bridging real-world workflows with structured, intuitive digital systems.",
        "My work spans system analysis & modeling (Use Case, Class, Sequence, DFD), UI/UX prototyping, and full web implementation using Astro, Svelte, Next.js, PHP, and .NET.",
      ],
    },
    specs: [
      {
        label: { id: "Nama Lengkap", en: "Full Name" },
        value: { id: "Cendra Kholifah Nuryadin", en: "Cendra Kholifah Nuryadin" },
      },
      {
        label: { id: "Domisili", en: "Base" },
        value: { id: "Subang, Jawa Barat, Indonesia", en: "Subang, West Java, Indonesia" },
      },
      {
        label: { id: "Pendidikan", en: "Education" },
        value: {
          id: "Sistem Informasi — JTIK Politeknik Negeri Subang",
          en: "Information Systems — Politeknik Negeri Subang",
        },
      },
      {
        label: { id: "Bahasa", en: "Languages" },
        value: {
          id: "Indonesia (Native), English (Working)",
          en: "Indonesian (Native), English (Working)",
        },
      },
      {
        label: { id: "Fokus Utama", en: "Core Focus" },
        value: {
          id: "Web Development, UI/UX & System Analysis",
          en: "Web Development, UI/UX & System Analysis",
        },
      },
      {
        label: { id: "Status", en: "Status" },
        value: {
          id: "Terbuka untuk Project, Magang & Kolaborasi",
          en: "Open for Projects, Internship & Collaboration",
        },
      },
    ],
    capabilities: [
      {
        area: { id: "Web & Frontend Modern", en: "Modern Web & Frontend" },
        tools: ["Next.js", "Astro", "Svelte", "Tailwind CSS", "TypeScript", "HTML/CSS/JS"],
      },
      {
        area: { id: "Sistem & Backend", en: "Systems & Backend" },
        tools: ["PHP", "Laravel", "MySQL", ".NET Desktop", "CRUD Architecture", "Java OOP"],
      },
      {
        area: { id: "Analisis & Desain UI/UX", en: "Analysis & UI/UX Design" },
        tools: ["Figma", "UML / Use Case", "Class & Sequence Diagram", "Design Systems", "Prototyping"],
      },
    ],
  },

  experience: [
    {
      id: "exp-pm",
      period: "2026",
      role: {
        id: "Project Manager — Project 1",
        en: "Project Manager — Project 1",
      },
      company: "JTIK — Politeknik Negeri Subang",
      location: "Subang, Jawa Barat",
      type: { id: "Project Tim", en: "Team Project" },
      description: {
        id: "Memimpin tim dalam perencanaan, pembagian tugas, penyusunan logbook progres, hingga rilis akhir aplikasi desktop Sistem Inventory (PROJECT1).",
        en: "Led the team through planning, task delegation, progress logbooks, and final release of the Inventory System desktop application (PROJECT1).",
      },
      highlights: {
        id: [
          "Mengkoordinasikan timeline pengerjaan dan sinkronisasi antar anggota tim hingga tahap finalisasi.",
          "Menghasilkan aplikasi desktop Windows Inventory System yang berhasil di-publish menjadi paket installer (setup.exe).",
        ],
        en: [
          "Coordinated sprint timelines and cross-member deliverables through finalization.",
          "Delivered the Windows Inventory System desktop app, successfully published as an installable package (setup.exe).",
        ],
      },
      stack: ["Project Management", "Visual Studio", ".NET Desktop", "ClickOnce"],
    },
    {
      id: "exp-1",
      period: "2025 — PRESENT",
      role: {
        id: "Web Builder & Information Systems Developer",
        en: "Web Builder & Information Systems Developer",
      },
      company: "Independent & Academic Projects",
      location: "Subang / Remote",
      type: { id: "Project & Eksplorasi", en: "Projects & Exploration" },
      description: {
        id: "Membangun berbagai website editorial, aplikasi manajemen data, dan prototipe sistem informasi dengan fokus pada kecepatan, keterbacaan, dan struktur sistem yang jelas.",
        en: "Building editorial websites, data management apps, and information system prototypes focused on speed, readability, and clean architecture.",
      },
      highlights: {
        id: [
          "Mengembangkan website Visit Jawa Barat (Astro + Svelte 5) dan Kinetic E-Bike (Astro + Tailwind v4).",
          "Merancang UI/UX & Design System lengkap untuk Sistem Informasi Peminjaman Fasilitas (SI-Fas JTIK).",
        ],
        en: [
          "Built Visit Jawa Barat (Astro + Svelte 5) and Kinetic E-Bike (Astro + Tailwind v4) web experiences.",
          "Designed complete UI/UX & Design System for SI-Fas JTIK facility booking platform.",
        ],
      },
      stack: ["Astro", "Svelte 5", "Next.js", "Tailwind CSS", "Figma"],
    },
    {
      id: "exp-2",
      period: "2025 — 2026",
      role: {
        id: "System Analyst & Full-Stack Student Builder",
        en: "System Analyst & Full-Stack Student Builder",
      },
      company: "JTIK — Politeknik Negeri Subang",
      location: "Subang, Jawa Barat",
      type: { id: "Akademik & Praktikum", en: "Academic & Lab Works" },
      description: {
        id: "Aktif mengerjakan proyek perancangan sistem informasi (APSI), pemrograman web (Laravel/PHP), basis data, pemrograman berorientasi objek (PBO), dan sistem informasi akuntansi.",
        en: "Delivered system analysis & design (APSI), web programming (Laravel/PHP), database modeling, OOP, and accounting information systems projects.",
      },
      highlights: {
        id: [
          "Merancang arsitektur SI-KUA (Use Case, Class, Sequence Diagram) dan Web Kelas Jadwal Piket.",
          "Membangun aplikasi web SI-Gudang (PHP + Auth + CRUD) serta aplikasi desktop Inventory System (.NET).",
        ],
        en: [
          "Architected SI-KUA system diagrams and WEB_KELAS class schedule portal.",
          "Built SI-Gudang web inventory app (PHP + Auth + CRUD) and .NET desktop Inventory System.",
        ],
      },
      stack: ["PHP", "Laravel", "MySQL", "UML", "Java / .NET"],
    },
  ] as ExperienceItem[],

  projects: [
    {
      id: "proj-visit-jabar",
      code: "PRJ // 001",
      title: "Visit Jawa Barat",
      category: "web",
      year: "2026",
      featured: true,
      status: {
        id: "Live Demo · GitHub Repo",
        en: "Live Demo · GitHub Repo",
      },
      role: {
        id: "Frontend & Editorial Web Developer",
        en: "Frontend & Editorial Web Developer",
      },
      summary: {
        id: "Website editorial pariwisata Jawa Barat dengan performa tinggi menggunakan Astro, Svelte 5, dan Tailwind CSS v4.",
        en: "Editorial West Java tourism website built for speed using Astro, Svelte 5, and Tailwind CSS v4.",
      },
      challenge: {
        id: "Menampilkan kekayaan destinasi wisata Jawa Barat dalam format majalah digital yang ringan dan interaktif.",
        en: "Presenting West Java's diverse destinations in a lightweight, interactive digital magazine format.",
      },
      solution: {
        id: "Menggunakan arsitektur islands Astro dipadukan komponen reaktif Svelte 5 dan styling Tailwind CSS v4.",
        en: "Combined Astro islands architecture with reactive Svelte 5 components and Tailwind CSS v4.",
      },
      impact: {
        id: "Tersedia di GitHub dan siap dideploy ke Netlify/Vercel.",
        en: "Available on GitHub and ready for Netlify/Vercel deployment.",
      },
      stack: ["Astro", "Svelte 5", "Tailwind CSS v4", "Lucide"],
      liveUrl: "/demos/visit-jawa-barat/index.html",
      repoUrl: "https://github.com/cendrakholifah-sketch/visit-jawa-barat",
    },
    {
      id: "proj-kinetic-ebike",
      code: "PRJ // 002",
      title: "Kinetic E-Bike",
      category: "web",
      year: "2026",
      featured: true,
      status: {
        id: "Live Demo · Static Build",
        en: "Live Demo · Static Build",
      },
      role: {
        id: "Web Developer",
        en: "Web Developer",
      },
      summary: {
        id: "Website showcase produk sepeda listrik futuristik dengan fokus pada performa static-site yang super cepat.",
        en: "Futuristic electric bike product showcase website built with high-speed static generation.",
      },
      challenge: {
        id: "Menyajikan spesifikasi teknis produk mobilitas modern agar terasa premium dan mudah dipahami calon pembeli.",
        en: "Communicating modern mobility specs in a premium yet approachable layout.",
      },
      solution: {
        id: "Dibangun di atas Astro 7 dan Tailwind CSS v4 dengan struktur komponen modular.",
        en: "Engineered with Astro 7 and Tailwind CSS v4 using modular product sections.",
      },
      impact: {
        id: "Build lokal sukses (dist/), siap di-push ke GitHub dan live hosting.",
        en: "Local production build ready (dist/), ready to push to GitHub and deploy.",
      },
      stack: ["Astro 7", "Tailwind CSS v4", "TypeScript"],
      liveUrl: "/demos/kinetic-ebike/index.html",
    },
    {
      id: "proj-sifas-jtik",
      code: "PRJ // 003",
      title: "SI-Fas JTIK (Polsub)",
      category: "design",
      year: "2026",
      featured: true,
      status: {
        id: "Live Prototype · HTML & Figma",
        en: "Live Prototype · HTML & Figma",
      },
      role: {
        id: "UI/UX Designer & System Architect",
        en: "UI/UX Designer & System Architect",
      },
      summary: {
        id: "Sistem Informasi Peminjaman Fasilitas JTIK Politeknik Negeri Subang—pengganti buku log fisik untuk cek jadwal lab, kelas, dan alat secara real-time.",
        en: "JTIK Politeknik Negeri Subang facility booking system—replacing physical logbooks with real-time lab, classroom, and equipment scheduling.",
      },
      challenge: {
        id: "Proses peminjaman lab dan alat masih mengandalkan buku log manual sehingga rawan bentrok jadwal.",
        en: "Manual paper logbooks caused scheduling conflicts and slow verification for labs and equipment.",
      },
      solution: {
        id: "Merancang User Flow lengkap, Design System V2, halaman Beranda, Fitur Inti, dan Modal Dialog booking dalam HTML interaktif & aset Figma.",
        en: "Designed full User Flow, Design System V2, Home, Core Features, and Booking Modal prototypes in interactive HTML & Figma.",
      },
      impact: {
        id: "Prototipe lengkap siap dijadikan acuan pengembangan aplikasi kampus.",
        en: "Complete interactive prototype ready as blueprint for campus implementation.",
      },
      stack: ["Figma", "HTML Prototype", "Design System", "UX Flow"],
      liveUrl: "/demos/sifas-jtik/03_Desktop_Beranda.html",
    },
    {
      id: "proj-si-gudang",
      code: "PRJ // 004",
      title: "SI-Gudang (Web Inventory)",
      category: "systems",
      year: "2026",
      status: {
        id: "Lokal (XAMPP / PHP) · Belum Deploy",
        en: "Local PHP App · Not Deployed",
      },
      role: {
        id: "Full-Stack PHP Developer",
        en: "Full-Stack PHP Developer",
      },
      summary: {
        id: "Aplikasi web manajemen gudang dan stok barang lengkap dengan autentikasi Login/Register dan operasi CRUD terstruktur.",
        en: "Web-based warehouse and stock management application featuring Login/Register authentication and structured CRUD operations.",
      },
      challenge: {
        id: "Pencatatan stok keluar-masuk barang membutuhkan validasi pengguna dan akses data yang terpusat.",
        en: "Tracking incoming and outgoing inventory required user authentication and centralized data access.",
      },
      solution: {
        id: "Mengembangkan modul backend koneksi database, navbar dinamis, halaman publik/admin, dan proses CRUD PHP.",
        en: "Built database connection layer, authentication flow, dynamic navigation, and PHP CRUD modules.",
      },
      impact: {
        id: "Aplikasi berjalan penuh di server lokal PHP/MySQL.",
        en: "Fully functional on local PHP/MySQL stack.",
      },
      stack: ["PHP", "MySQL", "HTML/CSS", "CRUD"],
    },
    {
      id: "proj-si-kua",
      code: "PRJ // 005",
      title: "SI-KUA (Sistem Informasi Pernikahan)",
      category: "systems",
      year: "2026",
      status: {
        id: "Live Demo · GitHub Repo",
        en: "Live Demo · GitHub Repo",
      },
      role: {
        id: "System Analyst",
        en: "System Analyst",
      },
      summary: {
        id: "Analisis dan perancangan Sistem Informasi KUA mencakup pemodelan SDLC, Use Case Diagram, Class Diagram, Sequence Diagram, serta prototipe web SI Pernikahan Terpadu.",
        en: "System analysis and design for KUA services covering SDLC, Use Case, Class, Sequence Diagrams, and an integrated Marriage Information System web prototype.",
      },
      challenge: {
        id: "Memetakan alur administrasi layanan pernikahan agar terdokumentasi secara standar sebelum tahap pengkodean.",
        en: "Mapping administrative marriage service workflows into standardized engineering models prior to coding.",
      },
      solution: {
        id: "Menyusun spesifikasi kebutuhan sistem dan diagram UML terverifikasi bersama tim.",
        en: "Produced verified UML diagrams and structured system specifications.",
      },
      impact: {
        id: "Dipublikasikan di repository GitHub SI-KUA.",
        en: "Published on the SI-KUA GitHub repository.",
      },
      stack: ["HTML Prototype", "UML", "Use Case", "Class & Sequence Diagram"],
      liveUrl: "/demos/si-kua/index.html",
      repoUrl: "https://github.com/cendrakholifah-sketch/SI-KUA",
    },
    {
      id: "proj-kalakarsa",
      code: "PRJ // 006",
      title: "KalaKarsa",
      category: "web",
      year: "2026",
      status: {
        id: "GitHub Repo",
        en: "GitHub Repo",
      },
      role: {
        id: "Developer",
        en: "Developer",
      },
      summary: {
        id: "Project pengembangan aplikasi web KalaKarsa yang dikelola dan diarsipkan melalui GitHub.",
        en: "KalaKarsa web application project hosted and versioned on GitHub.",
      },
      challenge: {
        id: "Membangun struktur project web kolaboratif dengan kontrol versi yang rapi.",
        en: "Structuring a collaborative web project with clean version control.",
      },
      solution: {
        id: "Implementasi kode terstruktur dan dokumentasi repository di GitHub.",
        en: "Implemented structured codebase and repository tracking on GitHub.",
      },
      impact: {
        id: "Tersedia publik di akun GitHub pribadi.",
        en: "Publicly available on personal GitHub.",
      },
      stack: ["Web", "Git", "GitHub"],
      repoUrl: "https://github.com/cendrakholifah-sketch/KalaKarsa",
    },
    {
      id: "proj-web-kelas",
      code: "PRJ // 007",
      title: "WEB_KELAS — Jadwal Piket",
      category: "web",
      year: "2026",
      status: {
        id: "GitHub Repo",
        en: "GitHub Repo",
      },
      role: {
        id: "Web Developer",
        en: "Web Developer",
      },
      summary: {
        id: "Portal web kelas untuk menampilkan informasi dan jadwal piket mahasiswa agar mudah diakses bersama.",
        en: "Class web portal displaying shared student schedules and duty rosters.",
      },
      challenge: {
        id: "Informasi jadwal piket kelas sering tercecer di grup chat.",
        en: "Class duty rosters were frequently buried in group chats.",
      },
      solution: {
        id: "Membuat halaman web sederhana yang cepat diakses lewat browser HP maupun laptop.",
        en: "Built a clean, fast web page accessible on both mobile and desktop.",
      },
      impact: {
        id: "Digunakan sebagai referensi jadwal kelas dan diarsipkan di GitHub.",
        en: "Used as class schedule reference and hosted on GitHub.",
      },
      stack: ["HTML", "CSS", "JavaScript"],
      repoUrl: "https://github.com/cendrakholifah-sketch/WEB_KELAS",
    },
    {
      id: "proj-fun-games",
      code: "PRJ // 008",
      title: "Fun-Games",
      category: "web",
      year: "2026",
      status: {
        id: "GitHub Repo",
        en: "GitHub Repo",
      },
      role: {
        id: "Frontend Developer",
        en: "Frontend Developer",
      },
      summary: {
        id: "Eksplorasi mini-game interaktif berbasis web untuk melatih logika JavaScript dan manipulasi DOM.",
        en: "Interactive web mini-games exploring JavaScript logic and DOM manipulation.",
      },
      challenge: {
        id: "Membangun interaksi game yang responsif langsung di browser tanpa engine berat.",
        en: "Creating responsive browser-based game interactions without heavy engines.",
      },
      solution: {
        id: "Menggunakan event handling dan logika state vanilla JavaScript.",
        en: "Implemented clean event handling and state logic in vanilla JavaScript.",
      },
      impact: {
        id: "Tersedia di GitHub sebagai portofolio eksplorasi interaktif.",
        en: "Hosted on GitHub as an interactive exploration piece.",
      },
      stack: ["HTML", "CSS", "JavaScript"],
      repoUrl: "https://github.com/cendrakholifah-sketch/Fun-Games",
    },
    {
      id: "proj-inventory-desktop",
      code: "PRJ // 009",
      title: "Inventory System (Desktop App)",
      category: "systems",
      year: "2026",
      status: {
        id: "Published Installer (setup.exe) · Lokal",
        en: "Published Desktop Installer · Local",
      },
      role: {
        id: "Project Manager & Desktop App Developer",
        en: "Project Manager & Desktop App Developer",
      },
      summary: {
        id: "Aplikasi desktop Windows untuk pencatatan inventori barang yang telah dikompilasi menjadi paket installer siap pasang.",
        en: "Windows desktop inventory management application compiled into a ready-to-install deployment package.",
      },
      challenge: {
        id: "Menyediakan aplikasi inventori offline yang dapat langsung diinstal di PC Windows.",
        en: "Delivering an offline inventory application installable directly on Windows PCs.",
      },
      solution: {
        id: "Membangun solusi di Visual Studio (.sln) dan mem-publish installer ClickOnce (PROJECT1.application & setup.exe).",
        en: "Built Visual Studio solution (.sln) and published ClickOnce installer (PROJECT1.application & setup.exe).",
      },
      impact: {
        id: "Paket instalasi desktop berhasil di-publish secara lokal.",
        en: "Desktop installation package successfully published locally.",
      },
      stack: ["Visual Studio", ".NET", "Windows Desktop", "ClickOnce"],
    },
    {
      id: "proj-interactive-gift",
      code: "PRJ // 010",
      title: "Interactive Celebration & Gift Web",
      category: "design",
      year: "2026",
      status: {
        id: "Live Demo · Interactive Web",
        en: "Live Demo · Interactive Web",
      },
      role: {
        id: "Creative Web Designer",
        en: "Creative Web Designer",
      },
      summary: {
        id: "Kumpulan micro-site interaktif bertema perayaan & personal storytelling (Dunia Kecil Kita, Birthday & Celebration Gift Web) dengan animasi dan audio.",
        en: "Collection of interactive celebration and personal storytelling micro-sites featuring custom animations and audio.",
      },
      challenge: {
        id: "Menghadirkan pengalaman ucapan digital yang terasa personal, emosional, dan berbeda dari kartu statis.",
        en: "Crafting digital greeting experiences that feel personal, emotional, and far beyond static cards.",
      },
      solution: {
        id: "Menggabungkan animasi CSS/JS custom, aset visual, dan kontrol audio interaktif.",
        en: "Combined custom CSS/JS animations, visual assets, and interactive audio triggers.",
      },
      impact: {
        id: "Berhasil menjadi eksperimen kreatif front-end yang berkesan.",
        en: "Delivered memorable creative front-end storytelling experiments.",
      },
      stack: ["HTML5", "CSS3", "JavaScript", "Audio & Motion"],
      liveUrl: "/demos/celebration-gift/index.html",
    },
    {
      id: "proj-pbo-cendra",
      code: "PRJ // 011",
      title: "OOP / PBO Lab Archive (SI1A)",
      category: "systems",
      year: "2025",
      status: {
        id: "GitHub Repo",
        en: "GitHub Repo",
      },
      role: {
        id: "Student Developer",
        en: "Student Developer",
      },
      summary: {
        id: "Arsip implementasi Pemrograman Berorientasi Objek (Encapsulation, Inheritance, Polymorphism) selama perkuliahan.",
        en: "Object-Oriented Programming lab archive covering Encapsulation, Inheritance, and Polymorphism.",
      },
      challenge: {
        id: "Menerapkan konsep OOP secara bersih pada studi kasus pemrograman terstruktur.",
        en: "Applying clean OOP principles to structured programming case studies.",
      },
      solution: {
        id: "Menyusun kode latihan dan tugas praktikum terorganisir di GitHub.",
        en: "Organized lab exercises and solutions cleanly on GitHub.",
      },
      impact: {
        id: "Terdokumentasi publik di GitHub.",
        en: "Publicly documented on GitHub.",
      },
      stack: ["OOP", "Java", "GitHub"],
      repoUrl: "https://github.com/cendrakholifah-sketch/pbo---cendra---10112019---SI1A",
    },
  ] as ProjectItem[],

  contact: {
    ctaTitle: {
      id: "Punya ide, proyek, atau visi yang ingin diwujudkan?",
      en: "Have an idea, project, or vision worth building?",
    },
    ctaSubtitle: {
      id: "Mari berdiskusi. Saya terbuka untuk kolaborasi pembuatan website, perancangan sistem informasi, proyek kampus/komunitas, maupun peluang magang.",
      en: "Let's talk. I'm open to web development collaborations, information system design, community projects, and internship opportunities.",
    },
    email: "cendrakholifah@gmail.com",
    whatsapp: "https://wa.me/6281324145313",
    whatsappDisplay: "+62 813-2414-5313",
    socials: [
      {
        name: "GitHub",
        handle: "@cendrakholifah-sketch",
        url: "https://github.com/cendrakholifah-sketch",
      },
      {
        name: "LinkedIn",
        handle: "Cendra Nuryadin",
        url: "https://www.linkedin.com/in/cendra-nuryadin-088590397",
      },
      {
        name: "Instagram",
        handle: "@cendrakn_",
        url: "https://www.instagram.com/cendrakn_",
      },
    ] as SocialLink[],
  },
};
