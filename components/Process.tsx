import { processSteps } from "@/lib/data";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

export default function Process() {
  return (
    <section className="border-y-4 border-ink bg-signal py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading eyebrow="Our Process" title="Discover → Strategize → Create → Grow" />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {processSteps.map((step) => (
            <Reveal key={step.step}>
              <article className="h-full border-[3px] border-ink bg-paper p-6 shadow-hard-sm">
                <p className="font-display text-5xl text-flame-dark">{step.step}</p>
                <h3 className="mt-3 font-display text-2xl uppercase text-ink">
                  {step.title}
                </h3>
                <p className="mt-2 leading-relaxed text-ink/75">
                  {step.description}
                </p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
