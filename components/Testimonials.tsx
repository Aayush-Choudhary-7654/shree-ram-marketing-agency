import { testimonials } from "@/lib/data";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

export default function Testimonials() {
  return (
    <section className="bg-cream py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading eyebrow="Testimonials" title="Clients say it best" />
        <div className="grid gap-6 md:grid-cols-3">
          {testimonials.map((t, i) => (
            <Reveal key={i}>
              <figure className="flex h-full flex-col border-[3px] border-ink bg-paper p-6 shadow-hard-sm">
                <span aria-hidden="true" className="font-display text-5xl leading-none text-flame">
                  &ldquo;
                </span>
                <blockquote className="mt-2 flex-1 leading-relaxed text-ink/85">
                  {t.quote}
                </blockquote>
                <figcaption className="mt-5 border-t-[3px] border-ink pt-4">
                  <p className="font-extrabold uppercase tracking-wide text-ink">
                    {t.name}
                  </p>
                  <p className="text-sm font-bold text-flame-dark">{t.role}</p>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
        <p className="mt-8 text-sm text-ink/60">
          Placeholder testimonials — replace with real client quotes in{" "}
          <code>lib/data.ts</code> before launch.
        </p>
      </div>
    </section>
  );
}
