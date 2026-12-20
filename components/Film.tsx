"use client";

import { useEffect, useRef, useState } from "react";

// The Yevorika x Pourik film. Plays muted on loop; a button turns sound on.
// With reduced motion on, it stays paused on the poster until asked to play.
export default function Film() {
  const ref = useRef<HTMLVideoElement>(null);
  const [sound, setSound] = useState(false);

  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => {
      if (mq.matches) v.pause();
      else v.play().catch(() => {});
    };
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  function toggle() {
    const v = ref.current;
    if (!v) return;
    const on = !sound;
    v.muted = !on;
    if (on) v.currentTime = 0;
    v.play().catch(() => {});
    setSound(on);
  }

  return (
    <div className="relative aspect-video overflow-hidden rounded-2xl border border-white/10 bg-black">
      <video
        ref={ref}
        src="/media/pourik-film.mp4"
        poster="/media/poster.jpg"
        muted
        loop
        playsInline
        preload="metadata"
        aria-label="Yevorika x Pourik film, 42 seconds"
        className="h-full w-full object-cover"
      />
      <button
        type="button"
        onClick={toggle}
        aria-pressed={sound}
        className="absolute right-4 bottom-4 min-h-11 rounded-full bg-ink/80 px-4 text-sm font-semibold text-white backdrop-blur hover:bg-ink focus-visible:outline-3 focus-visible:outline-brand"
      >
        {sound ? "Mute" : "Play with sound"}
      </button>
    </div>
  );
}
