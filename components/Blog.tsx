"use client";

import { useEffect, useState } from "react";
import { posts, type Post } from "@/lib/data";
import SectionHeading from "./SectionHeading";

export default function Blog() {
  const [selected, setSelected] = useState<Post | null>(null);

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
    <section id="blog" className="scroll-mt-24 bg-paper py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading eyebrow="Blog / Insights" title="Ideas worth stealing" />
        <div className="grid gap-6 md:grid-cols-3">
          {posts.map((post) => (
            <article
              key={post.id}
              className="flex h-full flex-col border-[3px] border-ink bg-cream p-6 shadow-hard-sm transition-transform hover:-translate-y-1"
            >
              <p className="mb-4 flex items-center justify-between text-xs font-extrabold uppercase tracking-[0.18em]">
                <span className="bg-ink px-2.5 py-1 text-signal">{post.category}</span>
                <span className="text-ink/60">{post.readTime}</span>
              </p>
              <h3 className="font-display text-2xl uppercase leading-tight text-ink">
                {post.title}
              </h3>
              <p className="mt-3 flex-1 leading-relaxed text-ink/75">
                {post.excerpt}
              </p>
              <button
                type="button"
                onClick={() => setSelected(post)}
                className="mt-5 self-start border-b-[3px] border-flame pb-0.5 font-extrabold uppercase tracking-wider text-flame-dark hover:text-ink"
              >
                Read More →
              </button>
            </article>
          ))}
        </div>
      </div>

      {selected && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={selected.title}
          className="fixed inset-0 z-[90] overflow-y-auto bg-ink/80 p-4"
          onClick={() => setSelected(null)}
        >
          <article
            className="mx-auto my-8 w-full max-w-2xl border-4 border-ink bg-paper p-6 shadow-hard-flame sm:p-10"
            onClick={(e) => e.stopPropagation()}
          >
            <p className="mb-3 inline-block bg-ink px-2.5 py-1 text-xs font-extrabold uppercase tracking-wider text-signal">
              {selected.category} • {selected.readTime}
            </p>
            <h3 className="font-display text-3xl uppercase leading-tight text-ink sm:text-4xl">
              {selected.title}
            </h3>
            {selected.body.map((paragraph, i) => (
              <p key={i} className="mt-5 text-lg leading-relaxed text-ink/85">
                {paragraph}
              </p>
            ))}
            <button
              type="button"
              onClick={() => setSelected(null)}
              className="mt-8 border-[3px] border-ink bg-flame px-6 py-3 font-extrabold uppercase tracking-wider text-ink shadow-hard-sm"
            >
              Back to Blog
            </button>
          </article>
        </div>
      )}
    </section>
  );
}
