import { whyChooseUs } from "@/lib/data";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

export default function WhyChooseUs() {
  return (
    <section className="bg-paper py-16 sm:py-24">
      <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-[0.9fr_1.1fr] lg:px-8">
        <div>
          <SectionHeading eyebrow="Why choose us" title="Bold ideas. Serious execution." />
          <p className="-mt-4 max-w-md text-lg leading-relaxed text-ink/80">
            Plenty of agencies can post content. We build a system — strategy,
            creative and advertising working together — so your brand grows
            every month, not just on good weeks.
          </p>
          <a
            href="#contact"
            className="mt-8 inline-block border-[3px] border-ink bg-flame px-7 py-3.5 font-extrabold uppercase tracking-wider text-ink shadow-hard transition-transform hover:-translate-y-0.5"
          >
            Get a Free Consultation
          </a>
        </div>
        <ol className="divide-y-[3px] divide-ink border-y-[3px] border-ink">
          {whyChooseUs.map((item, i) => (
            <Reveal key={item.title}>
              <li className="flex gap-5 py-5">
                <span className="font-display text-3xl text-flame-dark">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div>
                  <h3 className="font-display text-xl uppercase text-ink">
                    {item.title}
                  </h3>
                  <p className="mt-1 leading-relaxed text-ink/75">
                    {item.description}
                  </p>
                </div>
              </li>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
