import Image from "next/image";
import { Reveal } from "@/components/Reveal";
import { gigs } from "@/lib/site";

export function Visits() {
  return (
    <section id="visits" className="mx-auto max-w-6xl px-6 py-20 sm:px-10 md:py-28">
      <div className="grid gap-12 lg:grid-cols-[1fr_1.35fr] lg:gap-16">
        {/* On tablets the photo sits beside the intro instead of leaving half the row empty. */}
        <div className="md:max-lg:grid md:max-lg:grid-cols-[1fr_17rem] md:max-lg:grid-rows-[auto_1fr] md:max-lg:gap-x-12">
          <h2 className="font-display text-4xl text-velvet sm:text-5xl">Where Santa shows up</h2>
          <p className="mt-5 text-lg leading-relaxed">
            Tell Santa a little about your kids before the visit. He&apos;ll walk in
            already knowing their names.
          </p>
          <Reveal className="relative mt-8 aspect-[3/4] w-full max-w-sm -rotate-2 bg-white md:max-lg:col-start-2 md:max-lg:row-span-2 md:max-lg:row-start-1 md:max-lg:mt-0 md:max-lg:self-start p-2.5 pb-10 shadow-[0_10px_30px_-12px_rgb(38_33_31/0.45)]">
            <div className="relative h-full w-full overflow-hidden">
              <Image
                src="/photos/hug-for-santa.jpg"
                alt="A big hug for Santa Mickey"
                fill
                sizes="(min-width: 1024px) 364px, (min-width: 768px) 252px, (min-width: 432px) 364px, calc(100vw - 68px)"
                quality={90}
                className="object-cover"
              />
            </div>
          </Reveal>
        </div>

        <div>
          <dl className="border-b-2 border-pine/25">
            {gigs.map((gig) => (
              <Reveal key={gig.name} className="border-t-2 border-pine/25 py-6">
                <dt className="font-display text-2xl text-pine">{gig.name}</dt>
                <dd className="mt-2 max-w-prose text-lg leading-relaxed">{gig.detail}</dd>
              </Reveal>
            ))}
          </dl>

          <p className="mt-8 text-lg">
            Planning something that isn&apos;t on the list?{" "}
            <a href="#book" className="py-[11px] font-semibold text-velvet underline underline-offset-4">
              Tell Santa about it
            </a>
            .
          </p>
        </div>
      </div>
    </section>
  );
}
