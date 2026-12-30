import { services } from "@/lib/data";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

export default function Services() {
  return (
    <section id="services" className="scroll-mt-24 bg-cream py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading eyebrow="What we do" title="Services that grow brands" />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <Reveal key={service.number}>
              <article className="group h-full border-[3px] border-ink bg-paper p-6 shadow-hard-sm transition-transform hover:-translate-y-1">
                <div className="mb-4 flex items-start justify-between">
                  <span className="font-display text-4xl text-flame-dark">
                    {service.number}
                  </span>
                  <span
                    aria-hidden="true"
                    className="grid h-10 w-10 place-items-center border-[3px] border-ink bg-signal font-display text-lg transition-colors group-hover:bg-flame"
                  >
                    ↗
                  </span>
                </div>
                <h3 className="font-display text-2xl uppercase leading-tight text-ink">
                  {service.title}
                </h3>
                <p className="mt-3 leading-relaxed text-ink/75">
                  {service.description}
                </p>
                <ul className="mt-5 flex flex-wrap gap-2">
                  {service.tags.map((tag) => (
                    <li
                      key={tag}
                      className="border-2 border-ink bg-cream px-2.5 py-1 text-xs font-extrabold uppercase tracking-wider"
                    >
                      {tag}
                    </li>
                  ))}
                </ul>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
