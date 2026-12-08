import Image from "next/image";

import { PhotoPlaceholder } from "@/components/PhotoPlaceholder";
import { Reveal } from "@/components/Reveal";

/*
 * HOW TO ADD MICKEY'S REAL STORY
 * Only the four constants below need to change. Nothing further down does.
 *
 * 1. openingLine: one short sentence shown in big letters above the story.
 *    Leave it as null to skip it.
 * 2. storyParagraphs: the story itself, one string per paragraph (3 to 5 is
 *    about right). While this list is empty the page shows the dashed
 *    "story goes here" box instead.
 * 3. quote: one line worth pulling out and showing large, partway through the
 *    story. Leave it as null to hide it.
 *      const quote: StoryQuote | null = { text: "His words here.", attribution: "Mickey" };
 * 4. photo: put the picture in the `public` folder and point to it. A tall
 *    (portrait) photo fits best. Leave it as null to keep the photo placeholder.
 *      const photo: StoryPhoto | null = { src: "/mickey-early.jpg", alt: "What the photo shows" };
 */

interface StoryQuote {
  text: string;
  /** Who said it, for example "Mickey". Leave out to show the quote alone. */
  attribution?: string;
}

interface StoryPhoto {
  src: string;
  alt: string;
  /** Set to true for a photo that is wider than it is tall. */
  wide?: boolean;
  /** Optional Tailwind object-position class, for a photo whose subject is off-center. */
  position?: string;
}

const openingLine: string | null = "He did it once, just for fun.";

// Draft from what the family remembers. Check the details with Mickey.
const storyParagraphs: string[] = [
  "Mickey first put on the red suit for a family get-together. It was a one-time thing, just for fun.",
  "Then everyone there told him the same thing: he was really good at it. So he kept going.",
  // From the Metro Council meeting of December 11, 2014, where Mickey said he had done it for 15 years.
  "For 16 years he hosted a fundraiser that directly benefited the Home of the Innocents. In 2014 the Louisville Metro Council honored him for it at City Hall.",
  // 15 years in 2014 plus the 12 since. Add one to "27" each December.
  "Now, 27 years in, Santa Mickey visits homes, parties, schools and churches around Greater Louisville and Kentuckiana, at Christmas and all year long.",
];

const quote: StoryQuote | null = null;

const photo: StoryPhoto | null = {
  src: "/photos/posing-with-santa.jpg",
  alt: "Santa Mickey posing on a couch with a visitor while a girl takes their picture",
  position: "object-[25%_50%]",
};

// Shown only inside the placeholder box, as ideas for whoever writes the story.
const storyPrompts = [
  "The first time he put on the suit, and who talked him into it",
  "Why he kept doing it the next year",
  "A visit he still thinks about",
];

// The pull quote sits after this many paragraphs, or at the end of a shorter story.
const paragraphsBeforeQuote = 2;

const paragraphClasses = "text-lg leading-8";

export function Story() {
  const hasStory = storyParagraphs.length > 0;
  const firstParagraphs = storyParagraphs.slice(0, paragraphsBeforeQuote);
  const laterParagraphs = storyParagraphs.slice(paragraphsBeforeQuote);

  return (
    <section id="story" className="bg-velvet text-white">
      <div className="mx-auto grid max-w-6xl gap-x-16 gap-y-10 px-6 py-20 sm:px-10 md:grid-cols-[1fr_1.3fr] md:grid-rows-[auto_1fr] md:gap-y-8 md:py-28">
        <h2 className="font-display text-4xl sm:text-5xl md:col-start-2">How Mickey became Santa</h2>

        <Reveal className="w-full max-w-sm md:col-start-1 md:row-span-2 md:row-start-1 md:self-start">
          {photo ? (
            <div
              className={`relative overflow-hidden rounded-lg border-[6px] border-white bg-white/10 ${photo.wide ? "aspect-[3/2]" : "aspect-[4/5]"}`}
            >
              <Image
                src={photo.src}
                alt={photo.alt}
                fill
                sizes="(min-width: 1024px) 372px, (min-width: 768px) calc(43.5vw - 74px), (min-width: 432px) 372px, calc(100vw - 60px)"
                quality={90}
                className={`object-cover ${photo.position ?? ""}`}
              />
            </div>
          ) : (
            <PhotoPlaceholder
              tone="dark"
              label="An early photo of Mickey as Santa"
              className="aspect-[4/5] w-full rounded-lg"
            />
          )}
        </Reveal>

        <Reveal className="max-w-lg md:col-start-2">
          {openingLine && (
            <p className="mb-8 font-display text-2xl leading-snug sm:text-3xl sm:leading-snug">
              {openingLine}
            </p>
          )}

          {hasStory ? (
            <div className="space-y-6">
              {firstParagraphs.map((paragraph) => (
                <p key={paragraph} className={paragraphClasses}>
                  {paragraph}
                </p>
              ))}

              {quote && (
                <figure className="my-10 border-l-4 border-brass pl-6 sm:pl-8">
                  <blockquote className="font-display text-2xl leading-snug sm:text-3xl sm:leading-snug">
                    <p>&ldquo;{quote.text}&rdquo;</p>
                  </blockquote>
                  {quote.attribution && (
                    <figcaption className="mt-3 text-lg font-semibold">{quote.attribution}</figcaption>
                  )}
                </figure>
              )}

              {laterParagraphs.map((paragraph) => (
                <p key={paragraph} className={paragraphClasses}>
                  {paragraph}
                </p>
              ))}

              {/* A still from the council's own video of the meeting. It is small (480 by 360), so it is shown small. */}
              <figure className="mt-10 w-full max-w-sm -rotate-1 bg-white p-2 pb-3 text-ink shadow-[0_10px_30px_-12px_rgb(0_0_0/0.6)]">
                <Image
                  src="/photos/city-hall-2014.jpg"
                  alt="Santa Mickey holding his award beside a councilwoman at a Louisville Metro Council meeting"
                  width={480}
                  height={360}
                  sizes="(min-width: 432px) 368px, calc(100vw - 64px)"
                  quality={90}
                  className="h-auto w-full"
                />
                <figcaption className="px-1 pt-3 text-base">
                  City Hall, December 11, 2014
                </figcaption>
              </figure>
            </div>
          ) : (
            <div className="rounded-lg border-2 border-dashed border-white/50 bg-white/10 p-6 sm:p-8">
              <p className="text-xl font-semibold">Mickey&apos;s story goes here.</p>
              <p className="mt-3 text-lg leading-relaxed">
                Three to five short paragraphs in his own words. These are good places to start:
              </p>
              <ul className="mt-4 list-disc space-y-2 pl-6 text-lg leading-relaxed marker:text-white/70">
                {storyPrompts.map((prompt) => (
                  <li key={prompt}>{prompt}</li>
                ))}
              </ul>
              <p className="mt-6 border-t border-dashed border-white/40 pt-5 text-lg leading-relaxed">
                There is also room for one opening line in big letters and one favorite quote from Mickey.
              </p>
            </div>
          )}
        </Reveal>
      </div>
    </section>
  );
}
