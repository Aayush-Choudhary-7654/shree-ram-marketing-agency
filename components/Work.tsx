"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { projects, type Project } from "@/lib/data";
import SectionHeading from "./SectionHeading";

const filters = ["All", "Branding", "Social Media", "Advertising", "Content"] as const;
type Filter = (typeof filters)[number];

export default function Work() {
  const [filter, setFilter] = useState<Filter>("All");
  const [selected, setSelected] = useState<Project | null>(null);

  const visible =
    filter === "All" ? projects : projects.filter((p) => p.category === filter);

  // Close the project viewer with Escape; lock body scroll while open.
  useEffect(() => {
    if (!selected) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelected(null);
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [selected]);

  return (
    <section id="work" className="scroll-mt-24 bg-ink py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading eyebrow="Our Work" title="Work that gets noticed" dark />

        <div className="mb-10 flex flex-wrap gap-3" role="group" aria-label="Filter projects by category">
          {filters.map((f) => (
            <button
              key={f}
              type="button"
              onClick={() => setFilter(f)}
              aria-pressed={filter === f}
              className={`border-[3px] px-4 py-2 text-sm font-extrabold uppercase tracking-wider transition-colors ${
                filter === f
                  ? "border-flame bg-flame text-ink"
                  : "border-paper/40 bg-transparent text-paper hover:border-paper"
              }`}
            >
              {f}
            </button>
          ))}
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {visible.map((project) => (
            <article
              key={project.id}
              className="group border-[3px] border-paper/20 bg-coal transition-colors hover:border-flame"
            >
              <div className="relative overflow-hidden">
                <Image
                  src={project.image}
                  alt={`Placeholder artwork for ${project.title}`}
                  width={800}
                  height={600}
                  className="h-auto w-full transition-transform duration-300 group-hover:scale-105"
                />
                <span className="absolute left-3 top-3 bg-signal px-2.5 py-1 text-xs font-extrabold uppercase tracking-wider text-ink">
                  {project.category}
                </span>
                <span className="absolute right-3 top-3 bg-ink/85 px-2.5 py-1 text-xs font-bold uppercase tracking-wider text-paper">
                  Placeholder
                </span>
              </div>
              <div className="p-5">
                <h3 className="font-display text-xl uppercase leading-tight text-paper">
                  {project.title}
                </h3>
                <button
                  type="button"
                  onClick={() => setSelected(project)}
                  className="mt-4 inline-block border-b-[3px] border-flame pb-0.5 font-extrabold uppercase tracking-wider text-flame hover:text-signal"
                >
                  View Project →
                </button>
              </div>
            </article>
          ))}
        </div>

        <p className="mt-8 text-sm text-paper/60">
          Portfolio slots above are placeholders — replace them with real
          projects in <code className="text-signal">lib/data.ts</code>.
        </p>
      </div>

      {selected && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={selected.title}
          className="fixed inset-0 z-[90] grid place-items-center bg-ink/80 p-4"
          onClick={() => setSelected(null)}
        >
          <div
            className="max-h-[90vh] w-full max-w-2xl overflow-y-auto border-4 border-ink bg-paper shadow-hard-flame"
            onClick={(e) => e.stopPropagation()}
          >
            <Image
              src={selected.image}
              alt={`Placeholder artwork for ${selected.title}`}
              width={800}
              height={600}
              className="h-auto w-full"
            />
            <div className="p-6 sm:p-8">
              <p className="mb-2 inline-block bg-ink px-2.5 py-1 text-xs font-extrabold uppercase tracking-wider text-signal">
                {selected.category} • Placeholder project
              </p>
              <h3 className="font-display text-3xl uppercase leading-tight text-ink">
                {selected.title}
              </h3>
              <p className="mt-4 leading-relaxed text-ink/80">{selected.summary}</p>
              <ul className="mt-5 flex flex-wrap gap-2">
                {selected.services.map((s) => (
                  <li
                    key={s}
                    className="border-2 border-ink bg-cream px-2.5 py-1 text-xs font-extrabold uppercase tracking-wider"
                  >
                    {s}
                  </li>
                ))}
              </ul>
              <button
                type="button"
                onClick={() => setSelected(null)}
                className="mt-7 border-[3px] border-ink bg-flame px-6 py-3 font-extrabold uppercase tracking-wider text-ink shadow-hard-sm"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
