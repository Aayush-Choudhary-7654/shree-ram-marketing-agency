import Image from "next/image";

export default function Hero() {
  return (
    <section id="home" className="relative overflow-hidden bg-paper">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 pb-16 pt-12 sm:px-6 sm:pt-16 lg:grid-cols-[1.15fr_0.85fr] lg:px-8 lg:pb-24 lg:pt-20">
        <div>
          <p className="mb-5 inline-block -rotate-1 border-[3px] border-ink bg-signal px-3 py-1 text-xs font-extrabold uppercase tracking-[0.2em] text-ink">
            Digital Marketing • Branding • Social Media
          </p>
          <h1 className="font-display text-5xl uppercase leading-[0.92] text-ink sm:text-7xl xl:text-8xl">
            We turn{" "}
            <span className="bg-flame px-2 text-ink box-decoration-clone">
              creative ideas
            </span>{" "}
            into brand growth
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-ink/80">
            Shree Ram Marketing Agency helps small businesses, startups and
            established brands get noticed, trusted and chosen — with bold
            content, sharp strategy and campaigns built to bring enquiries,
            not just likes.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <a
              href="#work"
              className="border-[3px] border-ink bg-ink px-7 py-3.5 font-extrabold uppercase tracking-wider text-paper shadow-hard-flame transition-transform hover:-translate-y-0.5"
            >
              Explore Our Work
            </a>
            <a
              href="#contact"
              className="border-[3px] border-ink bg-cream px-7 py-3.5 font-extrabold uppercase tracking-wider text-ink shadow-hard transition-transform hover:-translate-y-0.5 hover:bg-signal"
            >
              Let&apos;s Work Together
            </a>
          </div>
          <ul className="mt-10 flex flex-wrap gap-x-8 gap-y-2 text-sm font-bold uppercase tracking-wider text-ink/70">
            <li>✦ Strategy-first</li>
            <li>✦ Content that sells</li>
            <li>✦ Monthly reporting</li>
          </ul>
        </div>

        <div className="relative mx-auto w-full max-w-md lg:max-w-none">
          <div className="rotate-2 border-4 border-ink bg-cream p-3 shadow-hard">
            <Image
              src="/images/hero-poster.svg"
              alt="Bold orange and charcoal poster artwork representing creative brand growth"
              width={800}
              height={1000}
              priority
              className="h-auto w-full"
            />
          </div>
          <p className="absolute -bottom-5 -left-2 -rotate-3 border-[3px] border-ink bg-ink px-4 py-2 font-display text-lg uppercase text-signal shadow-hard-flame sm:-left-6">
            Make them stop scrolling
          </p>
        </div>
      </div>
    </section>
  );
}
