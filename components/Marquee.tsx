const words = [
  "Social Media",
  "Branding",
  "Content",
  "Reels",
  "Advertising",
  "Digital Marketing",
];

/** Infinite scrolling strip. Content is duplicated for a seamless loop. */
export default function Marquee() {
  const row = [...words, ...words];
  return (
    <div
      aria-hidden="true"
      className="overflow-hidden border-y-4 border-ink bg-flame py-3"
    >
      <div className="animate-marquee flex w-max items-center gap-8 pr-8">
        {[0, 1].map((half) => (
          <div key={half} className="flex items-center gap-8">
            {row.map((word, i) => (
              <span
                key={`${half}-${i}`}
                className="flex items-center gap-8 font-display text-2xl uppercase text-ink"
              >
                {word}
                <span className="text-paper">✦</span>
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
