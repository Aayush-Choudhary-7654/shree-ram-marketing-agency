type Props = {
  eyebrow: string;
  title: string;
  dark?: boolean;
};

/** Consistent editorial section heading: orange eyebrow + huge display title. */
export default function SectionHeading({ eyebrow, title, dark = false }: Props) {
  return (
    <div className="mb-10 sm:mb-14">
      <p
        className={`mb-3 inline-block px-3 py-1 text-xs font-extrabold uppercase tracking-[0.2em] ${
          dark ? "bg-signal text-ink" : "bg-ink text-signal"
        }`}
      >
        {eyebrow}
      </p>
      <h2
        className={`font-display text-4xl uppercase leading-[0.95] sm:text-6xl lg:text-7xl ${
          dark ? "text-paper" : "text-ink"
        }`}
      >
        {title}
      </h2>
    </div>
  );
}
