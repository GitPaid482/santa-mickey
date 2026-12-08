"use client";

import { motion } from "motion/react";
import { useState } from "react";
import { GalleryPhoto } from "@/components/GalleryPhoto";
import { Lightbox } from "@/components/Lightbox";

interface Photo {
  /** Path inside the `public` folder. */
  src: string;
  /** Says what the photo shows. Used as the alt text and as the caption in the large view. */
  label: string;
  /** How far the print is tipped, in degrees, so the wall looks hand-hung. */
  tilt: number;
  /** Optional Tailwind object-position class, for photos whose subject is off-center. */
  position?: string;
}

// To add a photo: save it in `public/photos/` and add a line here. Tall (portrait) photos fit best.
const photos: Photo[] = [
  { src: "/photos/santa-mickey-home-visit.jpg", label: "Santa by the tree on a home visit", tilt: -2 },
  { src: "/photos/all-smiles-with-santa.jpg", label: "All smiles with Santa", tilt: 1.5 },
  { src: "/photos/two-boys-on-santas-lap.jpg", label: "Two little ones on Santa's lap", tilt: -1 },
  { src: "/photos/running-up-to-santa.jpg", label: "Running up to say hello", tilt: 2 },
  { src: "/photos/family-at-a-party.jpg", label: "A family photo at a holiday party", tilt: 1 },
  { src: "/photos/kids-meeting-santa.jpg", label: "Kids telling Santa what they want", tilt: -1.5 },
  { src: "/photos/couple-by-the-fireplace.jpg", label: "Grown-ups get a turn too", tilt: 2 },
  { src: "/photos/santa-holding-a-baby.jpg", label: "Santa with one of his youngest visitors", tilt: -2 },
  { src: "/photos/santa-mickey-early-days.jpg", label: "A group photo with Santa", tilt: 1 },
  { src: "/photos/santa-arriving-at-a-party.jpg", label: "Santa walking into a party", tilt: -1.5 },
  { src: "/photos/squeezing-in-with-santa.jpg", label: "Squeezing in for a photo", tilt: 2 },
  { src: "/photos/dad-and-daughters-with-santa.jpg", label: "A dad and his girls with Santa", tilt: -1 },
];

// Each print's picture area: the column width minus the white border around it.
const sizes = "(min-width: 1152px) 321px, (min-width: 640px) calc(33.4vw - 63px), calc(50vw - 48px)";

export function Photos() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section id="photos" className="mx-auto max-w-6xl px-6 py-20 sm:px-10 md:py-28">
      <h2 className="font-display text-4xl text-velvet sm:text-5xl">Santa at work</h2>

      <ul className="mt-12 grid grid-cols-2 gap-x-4 gap-y-6 sm:gap-x-6 sm:grid-cols-3 sm:gap-y-8">
        {photos.map((photo, index) => (
          <motion.li
            key={photo.src}
            className="aspect-[3/4] bg-white p-2 pb-7 shadow-[0_10px_30px_-12px_rgb(38_33_31/0.45)] sm:p-2.5 sm:pb-9"
            initial={{ rotate: photo.tilt }}
            whileHover={{ rotate: 0, scale: 1.04 }}
            transition={{ type: "spring", duration: 0.5, bounce: 0.3 }}
          >
            <GalleryPhoto src={photo.src} label={photo.label} sizes={sizes} position={photo.position} onOpen={() => setOpenIndex(index)} />
          </motion.li>
        ))}
      </ul>

      <Lightbox photos={photos} index={openIndex} onIndexChange={setOpenIndex} />
    </section>
  );
}
