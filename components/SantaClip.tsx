import { LoopingClip } from "@/components/LoopingClip";
import { Reveal } from "@/components/Reveal";

// To swap the clip: put the new video and a still frame from it in `public/videos/` and change these two paths.
const videoSrc = "/videos/santa-mickey-dancing.mp4";
const posterSrc = "/videos/santa-mickey-dancing.jpg";

// Who made the clip. Shown under the text as the credit.
const creditName = "@the.real.mr.tea";
const creditUrl = "https://www.instagram.com/the.real.mr.tea/";

export function SantaClip() {
  return (
    <section className="mx-auto grid max-w-6xl items-center gap-x-16 gap-y-10 px-6 pt-20 sm:px-10 md:grid-cols-[auto_1fr] md:pt-28">
      <Reveal className="w-64 -rotate-2 justify-self-center bg-white p-2 pb-7 shadow-[0_10px_30px_-12px_rgb(38_33_31/0.45)] sm:w-72 sm:p-2.5 sm:pb-9 md:justify-self-start">
        <LoopingClip
          src={videoSrc}
          poster={posterSrc}
          label="Santa Mickey dancing in a parking lot with two visitors"
        />
      </Reveal>

      <Reveal className="max-w-lg">
        <h2 className="font-display text-4xl text-velvet sm:text-5xl">And yes, he dances</h2>
        <p className="mt-5 text-lg leading-relaxed">
          Santa Mickey is up for a little fun between photos.
        </p>
        <p className="mt-4 text-base text-ink/75">
          Video by{" "}
          <a
            href={creditUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="py-2.5 font-semibold text-velvet underline underline-offset-4"
          >
            {creditName}
          </a>{" "}
          on Instagram
        </p>
      </Reveal>
    </section>
  );
}
