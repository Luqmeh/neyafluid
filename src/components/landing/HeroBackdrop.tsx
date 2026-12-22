"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { Pause, Play } from "lucide-react";

type Props = { poster: string; video: string };

export function HeroBackdrop({ poster, video }: Props) {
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
      <Image
        src={poster}
        alt=""
        fill
        priority
        sizes="100vw"
        className="absolute inset-0 -z-20 object-cover"
      />
      <video
        ref={ref}
        src={video}
        poster={poster}
        autoPlay
        muted
        loop
        playsInline
        aria-hidden="true"
        tabIndex={-1}
        className="absolute inset-0 -z-20 size-full object-cover motion-reduce:hidden"
      />
      <button
        type="button"
        onClick={toggle}
        aria-label={paused ? "Lire la vidéo d'arrière-plan" : "Mettre la vidéo d'arrière-plan en pause"}
        className="absolute right-5 bottom-5 flex size-10 items-center justify-center rounded-full border border-ink-foreground/50 text-ink-foreground transition-colors hover:bg-ink-foreground hover:text-ink motion-reduce:hidden"
      >
        {paused ? <Play className="size-4" aria-hidden="true" /> : <Pause className="size-4" aria-hidden="true" />}
      </button>
    </>
  );
}
