import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight, BookOpen, Leaf, MapPin } from "lucide-react";
import { projects } from "../data/projects";
import { Reveal } from "./Effects";

const perspectives = [
  {
    slug: "pyrorescue",
    label: "Belajar",
    icon: BookOpen,
    title: "Belajar terasa lebih hidup saat bisa dicoba.",
    description:
      "Di PyroRescue, dasar Python masuk ke dalam misi yang bisa dimainkan. Dari sini saya belajar merancang alur, antarmuka, dan petunjuk yang membantu orang terus mencoba.",
    number: "01",
  },
  {
    slug: "siagagambut",
    label: "Lingkungan",
    icon: Leaf,
    title: "Teknologi bisa membantu kita memahami sekitar.",
    description:
      "SiagaGambut mengajak pengguna mempelajari lahan basah dan melihat konsekuensi pilihan dalam skenario. Saya tertarik pada cara informasi yang rumit menjadi lebih dekat dan jelas.",
    number: "02",
  },
  {
    slug: "sipkos",
    label: "Keseharian",
    icon: MapPin,
    title: "Hal sederhana pun layak punya pengalaman yang baik.",
    description:
      "SIPKOS menyatukan pencarian, filter, dan pemesanan kos. Proyek ini menunjukkan perhatian saya pada alur yang praktis dan kebutuhan pengguna sehari-hari.",
    number: "03",
  },
];

export function FocusExplorer() {
  const [selected, setSelected] = useState(0);
  const perspective = perspectives[selected];
  const project = projects.find((item) => item.slug === perspective.slug);

  return (
    <Reveal className="focus-explorer">
      <div className="focus-header">
        <div>
          <span className="eyebrow">A CLOSER LOOK / 03 PERSPECTIVES</span>
          <h3>
            Apa yang membuat saya terus <em>berkarya?</em>
          </h3>
        </div>
        <p>
          Jelajahi tiga hal yang menghubungkan rasa ingin tahu saya dengan karya
          nyata.
        </p>
      </div>
      <div className="focus-shell">
        <div
          className="focus-menu"
          aria-label="Pilih hal yang ingin dijelajahi"
        >
          {perspectives.map((item, index) => (
            <button
              type="button"
              key={item.slug}
              aria-pressed={selected === index}
              aria-controls="focus-story"
              onClick={() => setSelected(index)}
            >
              <span className="focus-menu-number">{item.number}</span>
              <item.icon size={20} aria-hidden="true" />
              <span>{item.label}</span>
              <span className="focus-menu-arrow" aria-hidden="true">
                ↗
              </span>
            </button>
          ))}
        </div>
        <div
          className="focus-story"
          id="focus-story"
          key={perspective.slug}
          aria-live="polite"
        >
          <div className="focus-story-copy">
            <span className="eyebrow">
              PERSPECTIVE {perspective.number} /{" "}
              {perspective.label.toUpperCase()}
            </span>
            <h4>{perspective.title}</h4>
            <p>{perspective.description}</p>
            <Link
              to={`/projects/${perspective.slug}`}
              className="focus-story-link"
            >
              Lihat {project?.title} <ArrowUpRight size={17} />
            </Link>
          </div>
          {project?.coverImage && (
            <div className="focus-story-media">
              <img
                src={project.coverImage}
                alt={`Tampilan proyek ${project.title}`}
                loading="lazy"
                width="640"
                height="400"
              />
              <span>{project.title} / SELECTED WORK</span>
            </div>
          )}
        </div>
      </div>
    </Reveal>
  );
}
