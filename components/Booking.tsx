import { BookingForm } from "@/components/BookingForm";
import { Reveal } from "@/components/Reveal";
import { site } from "@/lib/site";

export function Booking() {
  return (
    <section id="book" aria-labelledby="book-heading" className="border-t-2 border-ink/10 bg-white/60">
      <div className="mx-auto grid max-w-6xl gap-12 px-6 py-20 sm:px-10 md:py-28 lg:grid-cols-[1fr_1.6fr] lg:gap-16">
        <Reveal>
          <h2 id="book-heading" className="font-display text-4xl text-velvet sm:text-5xl">
            Book a visit
          </h2>
          <p className="mt-5 text-lg leading-relaxed">
            Send the date and a few details. Santa will check his calendar and get
            back to you with a price and a plan. December weekends go first, so
            earlier is better.
          </p>
          {site.email && (
            <p className="mt-8 text-lg leading-relaxed">
              Rather write it out your own way?
              <br />
              Email{" "}
              <a href={`mailto:${site.email}`} className="py-2 font-semibold text-velvet underline underline-offset-4">
                {site.email}
              </a>
            </p>
          )}
        </Reveal>

        <Reveal>
          <BookingForm />
        </Reveal>
      </div>
    </section>
  );
}
