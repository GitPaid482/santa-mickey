"use client";

import { motion, useAnimate } from "motion/react";
import { useState } from "react";
import { useEntered } from "@/lib/entered";

const BRASS = "#dba844";
const BRASS_LIGHT = "#f3d792";
const BRASS_DARK = "#a87a22";
const THREAD = "#e7c88c";
const SNOW = "#f4f8fa";
const FUR_SHADE = "#d9e5ec";
const FUR_TICK = "#c3d3dc";

/* Buckle frame: rounded outer edge with the middle cut out so the strap shows through. */
const FRAME_PATH =
  "M110 8H190A18 18 0 0 1 208 26V94A18 18 0 0 1 190 112H110A18 18 0 0 1 92 94V26A18 18 0 0 1 110 8Z" +
  "M113 22H187A7 7 0 0 1 194 29V91A7 7 0 0 1 187 98H113A7 7 0 0 1 106 91V29A7 7 0 0 1 113 22Z";

const HOLES = [234, 258, 282];

/* Fur tufts as [width, height] pairs. Each row adds up to the 320px tile so it repeats cleanly. */
const FUR_TILE = 320;
const BACK_TUFTS = [
  [38, 14],
  [54, 20],
  [28, 10],
  [46, 17],
  [34, 12],
  [58, 21],
  [30, 11],
  [32, 12],
] as const;
const FRONT_TUFTS = [
  [44, 16],
  [30, 11],
  [52, 19],
  [36, 13],
  [26, 10],
  [48, 17],
  [34, 12],
  [50, 18],
] as const;

const tuftPath = (tufts: ReadonlyArray<readonly [number, number]>, baseline: number, bottom: number) => {
  const bumps = tufts.map(([width, height]) => `a${width / 2} ${height} 0 0 1 ${width} 0`).join("");
  return `M0 ${baseline}${bumps}V${bottom}H0Z`;
};

const FUR_TICKS = [
  "M16 74q5 -6 11 -3",
  "M52 86q3 -4 8 -2",
  "M92 71q6 -6 12 -2",
  "M128 84q4 -5 9 -3",
  "M166 76q4 -4 8 -2",
  "M200 87q5 -5 10 -3",
  "M238 72q5 -6 11 -2",
  "M276 83q4 -5 9 -3",
  "M304 75q3 -4 7 -2",
];

/*
 * Santa's belt. It buckles up as the visitor comes in (see lib/entered.ts),
 * and a squeeze of the buckle gets a belly laugh out of him.
 */
export function Belt() {
  const entered = useEntered();
  const [laughs, setLaughs] = useState(0);
  const [buckleRef, animateBuckle] = useAnimate<SVGSVGElement>();

  const laugh = () => {
    setLaughs((count) => count + 1);
    void animateBuckle(
      buckleRef.current,
      { rotate: [0, -9, 8, -6, 4, 0], y: [0, -7, 0, -4, 0, 0] },
      { duration: 0.7, ease: "easeInOut" },
    );
  };

  return (
    // z-10 keeps the buckle in front of the hero photo. Without it iPhones draw the photo over the buckle.
    <div className="relative z-10 overflow-x-clip">
      {/* Leather strap */}
      <div className="relative h-20 bg-coal md:h-24">
        <div className="absolute inset-x-0 top-0 h-[3px] bg-[#3a312e]" />
        <div className="absolute inset-x-0 bottom-0 h-[3px] bg-black/55" />
        <svg aria-hidden="true" className="absolute inset-x-0 top-[7px] md:top-[9px] h-0.5 w-full" focusable="false">
          <line x1="0" y1="1" x2="100%" y2="1" stroke={THREAD} strokeWidth="2" strokeDasharray="7 6" opacity="0.5" />
        </svg>
        <svg aria-hidden="true" className="absolute inset-x-0 bottom-[7px] md:bottom-[9px] h-0.5 w-full" focusable="false">
          <line x1="0" y1="1" x2="100%" y2="1" stroke={THREAD} strokeWidth="2" strokeDasharray="7 6" opacity="0.5" />
        </svg>

        {/* Buckle, strap tip and belt holes */}
        <motion.button
          type="button"
          onClick={laugh}
          aria-label="Squeeze Santa's belt buckle"
          className="absolute left-1/2 top-1/2 block h-[120px] w-[220px] -translate-x-1/2 -translate-y-1/2 cursor-pointer md:scale-[1.2]"
          initial={{ opacity: 0, y: -90, rotate: -30 }}
          animate={entered ? { opacity: 1, y: 0, rotate: 0 } : { opacity: 0, y: -90, rotate: -30 }}
          transition={{ type: "spring", duration: 1, bounce: 0.6, delay: 0.75 }}
          whileHover={{ scale: 1.06 }}
          whileTap={{ scale: 0.94 }}
        >
          {laughs > 0 && (
            <motion.span
              key={laughs}
              aria-hidden="true"
              className="pointer-events-none absolute bottom-full left-1/2 mb-2 w-max rounded-full bg-coal px-4 py-1 font-display text-2xl text-white"
              style={{ x: "-50%" }}
              initial={{ opacity: 0, y: 16, scale: 0.6, rotate: -6 }}
              animate={{ opacity: [0, 1, 1, 0], y: -34, scale: 1, rotate: 4 }}
              transition={{ duration: 1.5, ease: "easeOut", times: [0, 0.15, 0.7, 1] }}
            >
              Ho ho ho!
            </motion.span>
          )}
        <svg
          ref={buckleRef}
          aria-hidden="true"
          width="300"
          height="120"
          viewBox="0 0 300 120"
          focusable="false"
          className="absolute left-1/2 top-0 -translate-x-1/2 overflow-visible"
        >
          {/* Strap tip tucked through the buckle */}
          <path
            d="M100 25H46C28 25 16 44 14 60C16 76 28 95 46 95H100"
            fill="#272120"
            stroke="#4a403c"
            strokeWidth="2"
          />
          <path
            d="M100 32H47C33 32 23 47 21 60C23 73 33 88 47 88H100"
            fill="none"
            stroke={THREAD}
            strokeWidth="2"
            strokeDasharray="6 5"
            opacity="0.5"
          />

          {/* Leather keeper loop */}
          <rect x="56" y="16" width="14" height="88" rx="4" fill="#000" opacity="0.35" transform="translate(3 0)" />
          <rect x="56" y="16" width="14" height="88" rx="4" fill="#352d2a" stroke="#54483f" strokeWidth="1.5" />

          {/* Belt holes */}
          {HOLES.map((cx) => (
            <g key={cx}>
              <ellipse cx={cx} cy="60" rx="4.5" ry="6" fill="#000" />
              <path
                d={`M${cx - 4.5} 61a4.5 6 0 0 0 9 0`}
                fill="none"
                stroke="#fff"
                strokeWidth="1.5"
                opacity="0.28"
              />
            </g>
          ))}

          {/* Buckle frame */}
          <path d={FRAME_PATH} fillRule="evenodd" fill="#000" opacity="0.28" transform="translate(0 7)" />
          <path d={FRAME_PATH} fillRule="evenodd" fill={BRASS_DARK} transform="translate(0 3)" />
          <path d={FRAME_PATH} fillRule="evenodd" fill={BRASS} />
          <path
            d="M99 64V28A13 13 0 0 1 112 15H170"
            fill="none"
            stroke={BRASS_LIGHT}
            strokeWidth="3"
            strokeLinecap="round"
          />

          {/* Prong */}
          <rect x="108" y="62" width="84" height="10" rx="5" fill="#000" opacity="0.5" />
          <rect x="88" y="49" width="22" height="25" rx="5" fill={BRASS_DARK} />
          <rect x="96" y="57.5" width="110" height="11" rx="5.5" fill={BRASS_DARK} />
          <rect x="96" y="54.5" width="110" height="11" rx="5.5" fill={BRASS} />
          <path d="M103 58H190" fill="none" stroke={BRASS_LIGHT} strokeWidth="2" strokeLinecap="round" />
        </svg>
        </motion.button>
      </div>

      {/* Coat skirt and white fur hem. The bottom edge is the page color so it melts into the page. */}
      <svg aria-hidden="true" className="block h-[6.5rem] w-full bg-velvet-deep" focusable="false">
        <defs>
          <pattern id="belt-fur" width={FUR_TILE} height="104" patternUnits="userSpaceOnUse">
            <path d={tuftPath(BACK_TUFTS, 56, 104)} fill={FUR_SHADE} />
            <path d={tuftPath(FRONT_TUFTS, 65, 104)} fill={SNOW} />
            {FUR_TICKS.map((d) => (
              <path
                key={d}
                d={d}
                fill="none"
                stroke={FUR_TICK}
                strokeWidth="2"
                strokeLinecap="round"
              />
            ))}
          </pattern>
        </defs>
        <rect width="100%" height="6" fill="#000" opacity="0.22" />
        <rect width="100%" height="104" fill="url(#belt-fur)" />
        <rect y="96" width="100%" height="8" fill={SNOW} />
      </svg>
    </div>
  );
}
