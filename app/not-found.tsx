import type { Metadata } from "next";
import Link from "next/link";
import { Belt } from "@/components/Belt";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Page not found",
  description: "Santa couldn't find that page. Head back to the home page.",
};

export default function NotFound() {
  return (
    <div className="flex min-h-svh flex-col">
      <div className="flex flex-1 flex-col bg-velvet text-white">
        <header className="mx-auto w-full max-w-6xl px-6 pt-6 sm:px-10">
          <Link href="/" className="font-display text-2xl">
            {site.name}
          </Link>
        </header>

        <main className="mx-auto flex w-full max-w-6xl flex-1 flex-col justify-center px-6 py-20 sm:px-10 md:py-28">
          <h1 className="max-w-[14ch] font-display text-[clamp(3rem,9vw,6.5rem)] leading-[0.95]">
            Santa couldn&apos;t find that page
          </h1>
          <p className="mt-8 max-w-[34rem] text-xl leading-relaxed sm:text-2xl sm:leading-relaxed">
            He checked his list twice and it isn&apos;t on it. The link may be old or have a typo in it.
          </p>
          <div className="mt-9 flex flex-wrap items-center gap-x-7 gap-y-4">
            <Link
              href="/"
              className="rounded-md bg-brass px-7 py-3.5 text-lg font-semibold text-coal hover:bg-white"
            >
              Back to the home page
            </Link>
            <Link href="/#book" className="text-lg font-medium underline underline-offset-4">
              Book a visit
            </Link>
          </div>
        </main>
      </div>
      <Belt />
      <div className="h-10" />
    </div>
  );
}
