import Image from "next/image";

interface GalleryPhotoProps {
  src: string;
  label: string;
  /** The `sizes` hint for next/image: how wide this tile is at each screen width. */
  sizes: string;
  /** Optional Tailwind object-position class. */
  position?: string;
  onOpen: () => void;
}

export function GalleryPhoto({ src, label, sizes, position = "", onOpen }: GalleryPhotoProps) {
  return (
    <button
      type="button"
      onClick={onOpen}
      className="group relative block h-full w-full cursor-zoom-in overflow-hidden bg-pine/10"
    >
      <Image
        src={src}
        alt={label}
        fill
        sizes={sizes}
        quality={90}
        className={`object-cover ${position}`}
      />
      <span className="sr-only">. Open a larger view</span>
    </button>
  );
}
