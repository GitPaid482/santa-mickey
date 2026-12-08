"use client";

import { useEffect, useRef, useState } from "react";

// Phones only. A slim bar pinned to the bottom of the screen so booking is always one tap away.
// It stays out of the way while the hero (which has its own button) or the booking section is on screen.
export function BookBar() {
  const barRef = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const hero = document.getElementById("top")?.closest("header") ?? document.getElementById("top");
    const book = document.getElementById("book");
    const targets = [hero, book].filter((el): el is HTMLElement => el !== null);
    if (targets.length === 0) return;

    const onScreen = new Map<Element, boolean>(targets.map((el) => [el, el === hero]));

    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        onScreen.set(entry.target, entry.isIntersecting);
      }
      setVisible(![...onScreen.values()].some(Boolean));
    });

    for (const target of targets) observer.observe(target);
    return () => observer.disconnect();
  }, []);

  // While the bar is showing, tell the browser to keep that strip clear when it scrolls
  // a focused link or field into view, so keyboard focus is never hidden behind the bar.
  useEffect(() => {
    const bar = barRef.current;
    if (!visible || !bar || bar.offsetHeight === 0) return;

    const root = document.documentElement;
    const previous = root.style.scrollPaddingBottom;
    root.style.scrollPaddingBottom = `${bar.offsetHeight + 8}px`;
    return () => {
      root.style.scrollPaddingBottom = previous;
    };
  }, [visible]);

  return (
    <div
      ref={barRef}
      className={`fixed inset-x-0 bottom-0 z-40 border-t-4 border-brass bg-coal px-4 pt-3 pb-[calc(0.75rem+env(safe-area-inset-bottom))] transition-[translate,visibility] duration-300 ease-out motion-reduce:transition-none sm:hidden print:hidden ${
        visible ? "visible translate-y-0" : "invisible translate-y-full"
      }`}
    >
      <a
        href="#book"
        className="block rounded-md bg-brass px-6 py-3 text-center text-lg font-semibold text-coal hover:bg-white"
      >
        Book a visit
      </a>
    </div>
  );
}
