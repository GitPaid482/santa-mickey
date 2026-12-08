import Image from "next/image";
import { site } from "@/lib/site";

const navLinks = [
  { href: "#visits", label: "Visits" },
  { href: "#story", label: "His story" },
  { href: "#photos", label: "Photos" },
];

const photo = {
  src: "/photos/santa-mickey-by-the-tree.jpg",
  alt: "Santa Mickey smiling in his red suit beside a Christmas tree",
};

const pitch = "Home visits, parties, schools and churches, at Christmas and all year long.";

export function Hero() {
  return (
    <header id="top" className="relative bg-pine text-white">
      <div aria-hidden="true" className="awning" />

      <div className="mx-auto max-w-6xl px-6 pt-4 sm:px-10">
        {/* On phones the three page links drop to their own row under the name and button. */}
        <nav aria-label="Main" className="flex flex-wrap items-center justify-between gap-x-4 md:gap-x-6">
          <a href="#top" className="inline-flex min-h-11 items-center font-display text-xl min-[360px]:text-2xl">
            {site.name}
          </a>
          <ul className="order-last -mx-2 flex w-full items-center gap-x-3 text-base font-medium sm:order-none sm:mx-0 sm:ml-auto sm:w-auto sm:gap-x-2">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a href={link.href} className="inline-flex min-h-11 items-center px-2 underline-offset-4 hover:underline">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          <a
            href="#book"
            className="inline-flex bg-white text-pine hover:bg-snow min-h-11 items-center rounded-md px-4 text-base font-semibold min-[360px]:px-5"
          >
            Book a visit
          </a>
        </nav>

        {/* Tilted photo on the left, the name on the right. */}
          <div className="grid items-center gap-10 pt-10 pb-14 md:grid-cols-[20rem_1fr] md:gap-14 md:pt-14 md:pb-20">
            <div className="relative mx-auto aspect-[4/5] w-full max-w-[17rem] -rotate-2 border-8 border-white bg-coal md:max-w-none">
              <Image
                src={photo.src}
                alt={photo.alt}
                fill
                preload
                sizes="(min-width: 768px) 304px, 256px"
                quality={90}
                className="object-cover object-[60%_30%]"
              />
            </div>
            <div>
              <p className="text-lg font-semibold text-brass sm:text-xl">Now booking in {site.area}</p>
              <h1 className="mt-2 font-display text-[clamp(3.25rem,15vw,7.5rem)] leading-none">Santa Mickey</h1>
              <p className="mt-5 max-w-[30rem] text-pretty text-xl leading-relaxed sm:text-2xl sm:leading-relaxed">
                {pitch}
              </p>
              <a
                href="#book"
                className="mt-7 inline-flex min-h-14 items-center rounded-md bg-velvet px-8 text-lg font-semibold text-white hover:bg-velvet-deep"
              >
                Ask for a date
              </a>
            </div>
          </div>
      </div>
    </header>
  );
}
