import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { techStack, techDetails } from "../data/techStack";
export function SkillExplorer() {
  const [filter, setFilter] = useState("All"),
    [selected, setSelected] = useState("react");
  const info = techDetails[selected];
  return (
    <div className="skill-explorer">
      <div className="skill-top">
        <div>
          <span className="eyebrow">THE TOOLKIT / ALWAYS EVOLVING</span>
          <h3>Bahasa & tools di balik karya.</h3>
        </div>
        <p>
          Pilih teknologi untuk melihat penggunaannya.
          <br />
          Python & Kotlin: eksplorasi dan pengembangan kemampuan.
        </p>
      </div>
      <div
        className="language-summary"
        aria-label="Tingkat kemampuan bahasa pemrograman"
      >
        <span>BAHASA PEMROGRAMAN</span>
        <strong>
          PHP & JavaScript <em>· Mahir</em>
        </strong>
        <strong>
          TypeScript <em>· Terampil</em>
        </strong>
        <small>Python & Kotlin · Eksplorasi</small>
      </div>
      <div className="skill-filters" aria-label="Filter teknologi">
        {["All", "Language", "Frontend", "Backend", "Tools"].map((f) => (
          <button
            key={f}
            aria-pressed={f === filter}
            onClick={() => setFilter(f)}
          >
            {f}
          </button>
        ))}
      </div>
      <div className="skill-layout">
        <div className="skill-grid">
          {techStack
            .filter(
              (t) =>
                filter === "All" || techDetails[t.slug]?.category === filter,
            )
            .map((t) => (
              <button
                key={t.slug}
                className="skill-tile"
                aria-label={t.title}
                aria-pressed={selected === t.slug}
                onClick={() => setSelected(t.slug)}
              >
                <svg
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                  style={{
                    fill: t.slug === "github" ? "#e8e1f4" : "#" + t.hex,
                  }}
                >
                  <path d={t.path} />
                </svg>
                <span className="skill-tile-copy">
                  <span>{t.title}</span>
                  {techDetails[t.slug]?.level && (
                    <small>{techDetails[t.slug].level}</small>
                  )}
                </span>
                <ArrowUpRight size={14} />
              </button>
            ))}
        </div>
        <aside className="skill-inspector">
          <span className="eyebrow">IN FOCUS</span>
          <h4>{techStack.find((t) => t.slug === selected)?.title}</h4>
          <div className="skill-tags">
            <span className="skill-category">{info?.category}</span>
            {info?.level && <span className="skill-level">{info.level}</span>}
          </div>
          <p>{info?.note}</p>
          <div className="inspector-grid" aria-hidden="true" />
          <span className="skill-foot">LEARN · BUILD · ITERATE</span>
        </aside>
      </div>
    </div>
  );
}
