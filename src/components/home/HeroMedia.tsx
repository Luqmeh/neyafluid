"use client";

import Image from "next/image";
import { Pause, Play } from "lucide-react";
import { useRef, useState } from "react";

export function HeroMedia({ poster, video }: { poster: string; video: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  const [paused, setPaused] = useState(false);

  const toggle = () => {
    const el = ref.current;
    if (!el) return;
    if (el.paused) {
      void el.play();
      setPaused(false);
    } else {
      el.pause();
      setPaused(true);
    }
  };

  return (
    <>
      <div className="hero-media" aria-hidden="true">
        <Image src={poster} alt="" fill priority sizes="100vw" />
        <video ref={ref} src={video} poster={poster} autoPlay muted loop playsInline tabIndex={-1} />
      </div>
      <div className="hero-veil" aria-hidden="true" />
      <button
        type="button"
        onClick={toggle}
        aria-label={paused ? "Lire la vidéo d'arrière-plan" : "Mettre la vidéo d'arrière-plan en pause"}
        className="absolute bottom-5 left-5 z-10 flex size-10 items-center justify-center rounded-full border border-white/50 text-white motion-reduce:hidden"
      >
        {paused ? <Play className="size-4" aria-hidden="true" /> : <Pause className="size-4" aria-hidden="true" />}
      </button>
    </>
  );
}
