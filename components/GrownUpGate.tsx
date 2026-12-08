"use client";

import { motion } from "motion/react";
import { useEffect, useLayoutEffect, useState } from "react";
import { Snowfall } from "@/components/Snowfall";
import { markEntered } from "@/lib/entered";
import { BYPASS_PARAM, GROWN_UP_KEY, KIDS_URL, SITE_WRAPPER_ID } from "@/lib/grownUpGate";

// How long the gate takes to lift away once a grown-up is let in.
const LIFT_SECONDS = 0.8;

function setSiteLocked(locked: boolean) {
  const siteWrapper = document.getElementById(SITE_WRAPPER_ID);
  if (!siteWrapper) return;
  siteWrapper.inert = locked;
}

function hasBypassLink() {
  return new URLSearchParams(window.location.search).has(BYPASS_PARAM);
}

function readGrownUp() {
  if (hasBypassLink()) return true;
  try {
    return localStorage.getItem(GROWN_UP_KEY) === "1";
  } catch {
    return false;
  }
}

// Take the bypass word back out of the address bar once it has done its job.
function cleanAddressBar() {
  if (!hasBypassLink()) return;
  const url = new URL(window.location.href);
  url.searchParams.delete(BYPASS_PARAM);
  window.history.replaceState(window.history.state, "", url);
}

function hideGate() {
  document.documentElement.setAttribute("data-grown-up", "");
}

/*
 * The first thing every visitor sees: "grown-up or kid?". Grown-ups go on to the
 * site and are remembered on that device. Kids are sent to KIDS_URL instead.
 * The inline script in app/layout.tsx hides this for returning grown-ups (and for
 * anyone using the bypass link, see lib/grownUpGate.ts) before the page paints.
 * globals.css does the hiding, keyed on <html data-grown-up>.
 */
export function GrownUpGate() {
  const [leaving, setLeaving] = useState(false);

  // Re-apply the attribute (React's dev remount clears it) and keep the page behind the gate untouchable.
  useLayoutEffect(() => {
    const grownUp = readGrownUp();
    setSiteLocked(!grownUp);
    if (!grownUp) return;
    hideGate();
    cleanAddressBar();
    markEntered();
  }, []);

  // Safety net: if the lift-away animation never reports back, hide the gate anyway.
  useEffect(() => {
    if (!leaving) return;
    const timer = window.setTimeout(hideGate, LIFT_SECONDS * 1000 + 400);
    return () => window.clearTimeout(timer);
  }, [leaving]);

  const letGrownUpIn = () => {
    try {
      localStorage.setItem(GROWN_UP_KEY, "1");
    } catch {
      // Private browsing can block storage. They still get in, just not remembered.
    }
    setSiteLocked(false);
    setLeaving(true);
    // Start the site's opening animations now, so they play as the gate lifts away.
    markEntered();
  };

  return (
    <motion.div
      role="dialog"
      aria-modal="true"
      aria-labelledby="grown-up-gate-title"
      inert={leaving}
      className="grown-up-gate fixed inset-0 z-[100] overflow-y-auto bg-velvet shadow-[0_18px_40px_rgb(0_0_0/0.35)]"
      initial={false}
      animate={{ y: leaving ? "-105%" : "0%" }}
      transition={{ duration: LIFT_SECONDS, ease: [0.7, 0, 0.3, 1] }}
      onAnimationComplete={() => {
        if (leaving) hideGate();
      }}
    >
      <Snowfall />

      <div className="relative flex min-h-full flex-col items-center justify-center px-5 py-10 sm:px-6">
        <p className="font-display text-2xl text-white sm:text-3xl">Santa Mickey</p>

        {/* A note from the North Pole, pinned up a little crooked. */}
        <motion.div
          className="mt-6 w-full max-w-2xl bg-snow px-6 py-10 text-center text-ink shadow-[0_24px_50px_-18px_rgb(0_0_0/0.55)] sm:px-12 sm:py-14"
          initial={{ opacity: 0, y: 40, rotate: 0 }}
          animate={{ opacity: 1, y: 0, rotate: -1.5 }}
          transition={{ type: "spring", duration: 0.9, bounce: 0.35 }}
        >
          <p className="font-display text-2xl text-pine sm:text-3xl">Santa&apos;s watching</p>
          <h2
            id="grown-up-gate-title"
            className="mt-4 font-display text-[clamp(2.25rem,10vw,3.75rem)] leading-[1.05] text-velvet"
          >
            Are you a <span className="whitespace-nowrap">grown-up</span>{" "}
            <span className="whitespace-nowrap sm:block">or a kid?</span>
          </h2>
          <p className="mt-5 border-t-2 border-dashed border-pine/30 pt-5 text-xl leading-relaxed">
            Tell the truth. He always knows.
          </p>

          <div className="mt-8 flex flex-col items-stretch justify-center gap-4 sm:flex-row sm:items-center">
            <button
              type="button"
              onClick={letGrownUpIn}
              className="min-h-14 rounded-md bg-velvet px-8 text-xl font-semibold text-white transition-colors hover:bg-velvet-deep"
            >
              I&apos;m a grown-up
            </button>
            <a
              href={KIDS_URL}
              className="inline-flex min-h-14 items-center justify-center rounded-md border-2 border-pine px-8 text-xl font-semibold text-pine transition-colors hover:bg-pine hover:text-white"
            >
              I&apos;m a kid
            </a>
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
}
