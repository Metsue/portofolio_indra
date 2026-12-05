import {
  siLaravel,
  siPhp,
  siJavascript,
  siLivewire,
  siTailwindcss,
  siMysql,
  siVite,
  siHtml5,
  siCss,
  siPython,
  siKotlin,
  siReact,
  siTypescript,
  siGit,
  siGithub,
} from "simple-icons";
export const techStack = [
  siReact,
  siTypescript,
  siLaravel,
  siPhp,
  siJavascript,
  siPython,
  siKotlin,
  siTailwindcss,
  siMysql,
  siLivewire,
  siVite,
  siHtml5,
  siCss,
  siGit,
  siGithub,
];
export type SkillLevel = "Mahir" | "Terampil" | "Eksplorasi";
export const techDetails: Record<
  string,
  { category: string; note: string; level?: SkillLevel }
> = {
  react: {
    category: "Frontend",
    note: "Komponen interaktif pada portofolio ini.",
  },
  typescript: {
    category: "Language",
    note: "Type safety untuk antarmuka portofolio.",
    level: "Terampil",
  },
  laravel: {
    category: "Backend",
    note: "Backend PyroRescue, SiagaGambut, dan SIPKOS.",
  },
  php: {
    category: "Language",
    note: "Logika server dan aplikasi web berbasis Laravel.",
    level: "Mahir",
  },
  javascript: {
    category: "Language",
    note: "Interaksi web dan pengalaman game edukasi.",
    level: "Mahir",
  },
  python: {
    category: "Language",
    note: "Bahasa yang saya eksplorasi; juga menjadi materi belajar dalam PyroRescue.",
    level: "Eksplorasi",
  },
  kotlin: {
    category: "Language",
    note: "Eksplorasi pengembangan aplikasi Android.",
    level: "Eksplorasi",
  },
  tailwindcss: {
    category: "Frontend",
    note: "Styling antarmuka pada proyek web.",
  },
  mysql: { category: "Backend", note: "Penyimpanan data aplikasi." },
  livewire: {
    category: "Frontend",
    note: "Antarmuka reaktif dalam ekosistem Laravel.",
  },
  vite: { category: "Tools", note: "Development server dan build frontend." },
  html5: { category: "Frontend", note: "Struktur halaman yang semantik." },
  css: {
    category: "Frontend",
    note: "Layout responsif, perspektif 3D, dan animasi.",
  },
  git: { category: "Tools", note: "Versi kode dan alur pengembangan." },
  github: {
    category: "Tools",
    note: "Repository, GitHub Actions, dan deployment Pages.",
  },
};
