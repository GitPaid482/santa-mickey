"use client";

import { useEffect, useRef, useState } from "react";

interface LoopingClipProps {
  src: string;
  poster: string;
  /** Says what the clip shows, for people who can't see it. */
  label: string;
}

/*
 * A silent clip that starts by itself and loops. Tapping it pauses or plays it,
 * and it stays still for visitors who have asked their device for less motion.
 */
export function LoopingClip({ src, poster, label }: LoopingClipProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(true);
  // True once the visitor pauses it themselves, so scrolling back does not restart it.
  const pausedByVisitor = useRef(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      video.pause();
      return;
    }

    // iPhones only start a video by themselves when it is muted, and React leaves the
    // `muted` attribute out of the page it sends. So mute it here and start it by hand,
    // again each time the clip scrolls into view.
    video.muted = true;
    video.defaultMuted = true;
    const start = async () => {
      try {
        await video.play();
      } catch {
        // The phone refused (Low Power Mode does this). The play button stays up instead.
        setPlaying(false);
      }
    };
    void start();

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting && video.paused && !pausedByVisitor.current) void start();
      },
      { threshold: 0.25 },
    );
    observer.observe(video);
    return () => observer.disconnect();
  }, []);

  const toggle = () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      pausedByVisitor.current = false;
      void video.play();
      return;
    }
    pausedByVisitor.current = true;
    video.pause();
  };

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={playing ? "Pause the video" : "Play the video"}
      className="relative block w-full cursor-pointer"
    >
      <video
        ref={videoRef}
        className="block aspect-[9/16] w-full bg-pine/10 object-cover"
        src={src}
        poster={poster}
        autoPlay
        loop
        muted
        playsInline
        preload="metadata"
        aria-label={label}
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
      />
      {!playing && (
        <span
          aria-hidden="true"
          className="absolute left-1/2 top-1/2 flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white text-velvet shadow-lg"
        >
          <svg width="22" height="26" viewBox="0 0 22 26" fill="currentColor" focusable="false">
            <path d="M2 1.5v23L21 13z" />
          </svg>
        </span>
      )}
    </button>
  );
}
