"use client";

import Image from "next/image";
import { useEffect, useRef, type KeyboardEvent, type TouchEvent } from "react";

export interface LightboxPhoto {
  src: string;
  label: string;
}

interface LightboxProps {
  photos: LightboxPhoto[];
  /** Which photo is showing, or null when the lightbox is closed. */
  index: number | null;
  onIndexChange: (index: number | null) => void;
}

// A sideways swipe has to travel this far (in px) to count as "next" or "previous".
const SWIPE_DISTANCE = 48;

const roundButton =
  "flex h-12 w-12 shrink-0 items-center justify-center rounded-full border-2 border-white/60 text-white hover:bg-white/15";

export function Lightbox({ photos, index, onIndexChange }: LightboxProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const touchStart = useRef<{ x: number; y: number } | null>(null);
  const swiped = useRef(false);
  const isOpen = index !== null;
  const photo = index === null ? undefined : photos[index];
  const hasSeveral = photos.length > 1;

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog || !isOpen) return;
    if (!dialog.open) dialog.showModal();

    // Keep the page behind from scrolling while a photo is open
    const root = document.documentElement;
    const previousOverflow = root.style.overflow;
    root.style.overflow = "hidden";
    return () => {
      root.style.overflow = previousOverflow;
    };
  }, [isOpen]);

  // Closing the native dialog (button, Escape or tapping the photo) fires onClose,
  // and the browser puts focus back on the photo that opened it.
  const close = () => dialogRef.current?.close();

  const step = (change: number) => {
    if (index === null || !hasSeveral) return;
    onIndexChange((index + change + photos.length) % photos.length);
  };

  // On phones, swiping left or right moves between photos. Two fingers are left alone for pinch zoom.
  const handleTouchStart = (event: TouchEvent<HTMLDivElement>) => {
    swiped.current = false;
    const touch = event.touches[0];
    touchStart.current = event.touches.length === 1 && touch ? { x: touch.clientX, y: touch.clientY } : null;
  };

  const handleTouchEnd = (event: TouchEvent<HTMLDivElement>) => {
    const start = touchStart.current;
    const touch = event.changedTouches[0];
    touchStart.current = null;
    if (!start || !touch) return;

    const movedX = touch.clientX - start.x;
    const movedY = touch.clientY - start.y;
    if (Math.abs(movedX) < SWIPE_DISTANCE || Math.abs(movedX) < Math.abs(movedY)) return;

    swiped.current = true;
    step(movedX < 0 ? 1 : -1);
  };

  // A swipe must not also count as the tap that closes the photo.
  const handlePhotoClick = () => {
    if (swiped.current) {
      swiped.current = false;
      return;
    }
    close();
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLDialogElement>) => {
    if (event.key === "ArrowLeft") step(-1);
    if (event.key === "ArrowRight") step(1);
  };

  return (
    <dialog
      ref={dialogRef}
      aria-label="Photo viewer"
      onClose={() => onIndexChange(null)}
      onKeyDown={handleKeyDown}
      className="fixed inset-0 m-0 h-dvh max-h-none w-screen max-w-none overflow-hidden bg-coal/95 p-0 text-white backdrop:bg-coal"
    >
      {photo && index !== null && (
        <div className="flex h-full flex-col gap-4 p-4 sm:p-6">
          <div className="flex items-center justify-between gap-4">
            <p className="text-lg text-white/90">
              {hasSeveral ? `Photo ${index + 1} of ${photos.length}` : ""}
            </p>
            <button
              type="button"
              onClick={close}
              aria-label="Close photo"
              className="rounded-md border-2 border-white/60 px-6 py-2.5 text-lg font-semibold hover:bg-white/15"
            >
              Close
            </button>
          </div>

          {/* Tapping the photo closes it too, and swiping it changes photos. Keyboard users have Close, Escape and the arrow keys. */}
          <div
            className="relative min-h-0 flex-1 cursor-zoom-out touch-pinch-zoom"
            onClick={handlePhotoClick}
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
            onTouchCancel={() => {
              touchStart.current = null;
            }}
          >
            <Image key={photo.src} src={photo.src} alt={photo.label} fill sizes="100vw" quality={90} className="object-contain" />
          </div>

          <div className="flex items-center justify-between gap-4">
            {hasSeveral && (
              <button type="button" onClick={() => step(-1)} aria-label="Previous photo" className={roundButton}>
                <svg aria-hidden="true" viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M15 5l-7 7 7 7" />
                </svg>
              </button>
            )}
            <p aria-live="polite" className="flex-1 text-center text-lg leading-snug">
              {photo.label}
            </p>
            {hasSeveral && (
              <button type="button" onClick={() => step(1)} aria-label="Next photo" className={roundButton}>
                <svg aria-hidden="true" viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M9 5l7 7-7 7" />
                </svg>
              </button>
            )}
          </div>
        </div>
      )}
    </dialog>
  );
}
