interface KindWord {
  /** The family's own words, copied exactly. No quote marks needed. */
  quote: string;
  /** Who said it, the way they want to be named. Example shape: first name and last initial. */
  name: string;
  /** The kind of visit and the year. Example shape: "Home visit, 2025". */
  detail?: string;
}

// Real notes only. Never add made-up quotes or names here.
// While this list is empty the section shows three marked placeholders.
const kindWords: KindWord[] = [];

const emptySlots = [
  {
    label: "A note from a parent after a home visit goes here",
    hint: "Their own words, the name they want shown and the year of the visit.",
  },
  {
    label: "A note from a party host goes here",
    hint: "A family party or a company party. Ask before sharing it.",
  },
  {
    label: "A note from a teacher, church or daycare goes here",
    hint: "A few sentences is plenty. Keep their wording exactly as they wrote it.",
  },
];

// Letters come in slightly different widths, like notes pinned to a board.
const widths = [
  "md:col-span-7",
  "md:col-span-5 md:mt-10",
  "md:col-span-8 md:col-start-3",
];

const stampColors = ["text-velvet", "text-pine"];

interface StampProps {
  className?: string;
}

function Stamp({ className = "" }: StampProps) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 44 52"
      className={`h-[3.25rem] w-11 shrink-0 ${className}`}
      fill="none"
      stroke="currentColor"
    >
      <rect x="2" y="2" width="40" height="48" strokeWidth="2.5" strokeDasharray="0.1 5" strokeLinecap="round" />
      <rect x="6.5" y="6.5" width="31" height="39" strokeWidth="1.5" />
      <path d="M22 13l-7 9h4l-6 8h7v6h4v-6h7l-6-8h4z" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function KindWords() {
  const hasNotes = kindWords.length > 0;

  return (
    <section id="kind-words" className="mx-auto max-w-6xl px-6 py-20 sm:px-10 md:py-28">
      <div className="max-w-2xl">
        <h2 className="font-display text-4xl text-velvet sm:text-5xl">Notes from families</h2>
        {hasNotes && (
          <p className="mt-5 text-lg leading-relaxed">
            Kind words from the people Santa Mickey has visited, shared with their permission.
          </p>
        )}
      </div>

      {hasNotes ? (
        <div className="mt-12 grid gap-6 md:grid-cols-12 md:items-start md:gap-8">
          {kindWords.map((note, index) => (
            <figure
              key={`${note.name}-${note.quote}`}
              className={`rounded-sm border border-ink/20 bg-white p-6 sm:p-8 ${widths[index % widths.length]}`}
            >
              <Stamp className={`float-right mb-3 ml-5 ${stampColors[index % stampColors.length]}`} />
              <blockquote className="text-xl leading-relaxed sm:text-2xl sm:leading-relaxed">
                <p>&ldquo;{note.quote}&rdquo;</p>
              </blockquote>
              <figcaption className="mt-6 clear-both border-t border-ink/20 pt-4 text-lg">
                <span className="font-semibold">{note.name}</span>
                {note.detail && <span className="block text-ink/75">{note.detail}</span>}
              </figcaption>
            </figure>
          ))}
        </div>
      ) : (
        <ul className="mt-12 grid gap-6 md:grid-cols-12 md:items-start md:gap-8">
          {emptySlots.map((slot, index) => (
            <li
              key={slot.label}
              className={`rounded-lg border-2 border-dashed border-pine/40 bg-pine/5 p-6 text-pine sm:p-8 ${widths[index % widths.length]}`}
            >
              <Stamp className="float-right mb-3 ml-5 opacity-60" />
              <p className="text-xl font-semibold leading-snug">{slot.label}</p>
              <p className="mt-3 text-lg leading-relaxed">{slot.hint}</p>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
