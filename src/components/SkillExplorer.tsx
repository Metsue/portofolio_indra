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
          <h3>Tools behind the ideas.</h3>
        </div>
        <p>
          Pilih teknologi untuk melihat penggunaannya.
          <br />
          Python & Kotlin: eksplorasi dan pengembangan kemampuan.
        </p>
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
                <span>{t.title}</span>
                <ArrowUpRight size={14} />
              </button>
            ))}
        </div>
        <aside className="skill-inspector">
          <span className="eyebrow">IN FOCUS</span>
          <h4>{techStack.find((t) => t.slug === selected)?.title}</h4>
          <span className="skill-category">{info?.category}</span>
          <p>{info?.note}</p>
          <div className="inspector-grid" aria-hidden="true" />
          <span className="skill-foot">LEARN · BUILD · ITERATE</span>
        </aside>
      </div>
    </div>
  );
}
