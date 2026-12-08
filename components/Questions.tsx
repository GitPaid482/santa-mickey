import * as motion from "motion/react-client";
import { site } from "@/lib/site";

interface QuestionItem {
  question: string;
  answer: string;
}

const questions: QuestionItem[] = [
  {
    question: "Where does Santa Mickey visit?",
    answer: `${site.area}. If you aren't sure you're close enough, ask.`,
  },
  {
    question: "How does payment work?",
    answer: "Cash only, paid on the day of the visit.",
  },
  {
    question: "Can our pets be in the visit?",
    answer:
      "Not as a rule. If you'd like a pet in the room or in the photos, talk to Mickey about it before the day.",
  },
  {
    question: "How far ahead should we book?",
    answer:
      "As early as you can. December weekends go first. If your date is coming up fast, ask anyway.",
  },
  {
    question: "Does Santa bring the gifts, or do we?",
    answer:
      "Gifts aren't required. Santa brings a little something himself, like a coloring book or a stuffed elf. If you have gifts you want him to hand out, let him know ahead of time.",
  },
  {
    question: "What if my child is scared of Santa?",
    answer:
      "That's common and it's okay. Nobody has to sit on his lap. A wave from across the room counts as a good visit. Tell Santa ahead of time and he'll give them room. Mickey is really good with kids, and when one won't come close he has his ways of winning them over and getting the picture.",
  },
];

// Same soft shadow as the photo prints, so the list reads as one more thing pinned to the page.
const paperShadow = "shadow-[0_10px_30px_-12px_rgb(38_33_31/0.45)]";

// Each tick leans a little differently, the way they do when written by hand.
const tickTilts = [-6, 4, -2, 7, -4, 3];

// The tick is drawn in once, when its question scrolls into view.
const tick = {
  blank: { pathLength: 0, opacity: 0 },
  ticked: {
    pathLength: 1,
    opacity: 1,
    transition: { pathLength: { duration: 0.45, ease: "easeOut", delay: 0.15 }, opacity: { duration: 0.01, delay: 0.15 } },
  },
} as const;

export function Questions() {
  return (
    <section id="questions" className="mx-auto max-w-6xl px-3 pb-20 sm:px-10 md:pb-28">
      <div className="relative">
        {/* A second sheet peeking out from under the list */}
        <div aria-hidden="true" className={`absolute inset-0 rotate-[0.5deg] bg-white md:rotate-1 ${paperShadow}`} />
        {/* The strip of tape holding it up */}
        <div aria-hidden="true" className="absolute -top-3 left-1/2 z-10 h-7 w-28 -translate-x-1/2 -rotate-3 bg-brass/85" />

        <div className={`relative bg-white px-4 pb-8 pt-10 sm:px-10 sm:pb-12 sm:pt-14 lg:px-14 ${paperShadow}`}>
          <h2 className="border-b-2 border-velvet pb-5 font-display text-4xl text-velvet sm:text-5xl">Good to know</h2>

          <dl className="md:columns-2 md:gap-x-12 lg:gap-x-16">
            {questions.map((item, index) => (
              <motion.div
                key={item.question}
                initial="blank"
                whileInView="ticked"
                viewport={{ once: true, amount: 0.6 }}
                className="ml-8 break-inside-avoid border-b-2 border-l-2 border-b-pine/15 border-l-velvet/30 py-6 pl-4 sm:ml-9 sm:pl-5"
              >
                <dt className="relative font-display text-[1.375rem] leading-snug text-pine sm:text-2xl sm:leading-snug">
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 26 24"
                    fill="none"
                    className="absolute -left-12 top-0.5 h-6 w-6 text-velvet sm:-left-14"
                    style={{ rotate: `${tickTilts[index % tickTilts.length]}deg` }}
                  >
                    <motion.path
                      d="M3 13.5c2.2 1.6 4 3.6 5.6 6.3C11.6 12.6 16 7 22.5 2.8"
                      stroke="currentColor"
                      strokeWidth="3"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      variants={tick}
                    />
                  </svg>
                  {item.question}
                </dt>
                <dd className="mt-2 text-lg leading-relaxed">{item.answer}</dd>
              </motion.div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
