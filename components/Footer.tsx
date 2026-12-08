import { cacheLife } from "next/cache";
import { site } from "@/lib/site";

const pageLinks = [
  { href: "#visits", label: "Visits" },
  { href: "#story", label: "His story" },
  { href: "#photos", label: "Photos" },
  { href: "#questions", label: "Questions" },
];

const linkClasses = "underline decoration-white/40 underline-offset-4 hover:decoration-brass";

// Vertical padding on an inline link makes it easier to tap without moving the lines around it.
const tapPadding = "py-[11px]";

// The page is prerendered, so the year is read inside a cached function:
// it is set when the page is built and refreshed in the background about once a day.
const getCopyrightYear = async () => {
  "use cache";
  cacheLife("days");
  return new Date().getFullYear();
};

export async function Footer() {
  const year = await getCopyrightYear();

  return (
    <footer className="bg-coal text-white">
      {/* Thin brass rule, the same metal as the belt buckle */}
      <div aria-hidden="true" className="h-1 bg-brass" />

      {/* Extra bottom padding on phones keeps the last line clear of the fixed BookBar */}
      <div className="mx-auto max-w-6xl px-6 pt-14 pb-[calc(6.5rem+env(safe-area-inset-bottom))] sm:px-10 sm:pb-10 md:pt-16">
        <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-8">
          <div>
            <p className="font-display text-4xl">{site.name}</p>
            <p className="mt-3 text-lg text-white/85">Visiting {site.area}.</p>
            {site.email && (
              <p className="mt-3 text-lg text-white/85">
                <a href={`mailto:${site.email}`} className={`font-semibold break-words text-white ${tapPadding} ${linkClasses}`}>
                  {site.email}
                </a>
              </p>
            )}
          </div>
          <a
            href="#book"
            className="inline-block rounded-md bg-brass px-6 py-3 text-lg font-semibold text-coal hover:bg-white"
          >
            Book a visit
          </a>
        </div>

        <nav aria-label="Footer" className="mt-10">
          <ul className="flex flex-wrap gap-x-7 text-lg">
            {pageLinks.map((link) => (
              <li key={link.href}>
                <a href={link.href} className={`inline-flex min-h-11 items-center ${linkClasses}`}>
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="mt-8 flex flex-wrap items-center justify-between gap-x-8 gap-y-3 border-t border-white/20 pt-6 text-base text-white/75">
          <p>
            &copy; {year} {site.name}
          </p>
          <a href="#top" className={`-my-2.5 py-2.5 ${linkClasses}`}>
            Back to top
          </a>
        </div>
      </div>
    </footer>
  );
}
