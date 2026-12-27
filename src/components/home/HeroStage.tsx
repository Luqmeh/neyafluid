"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";

const pieces = [
  {
    className: "hero-piece hero-tank",
    src: "/images/hero/tank.webp",
    alt: "Visuel illustratif d'un ballon de stockage d'eau chaude",
    width: 454,
    height: 889,
  },
  {
    className: "hero-piece hero-boiler",
    src: "/images/hero/boiler.webp",
    alt: "Visuel illustratif d'une chaudière électrique",
    width: 485,
    height: 732,
  },
  {
    className: "hero-piece hero-vessel",
    src: "/images/hero/vessel.webp",
    alt: "Visuel illustratif d'un vase d'expansion",
    width: 482,
    height: 811,
  },
  {
    className: "hero-piece hero-pump",
    src: "/images/hero/pump.webp",
    alt: "Visuel illustratif d'un circulateur",
    width: 568,
    height: 484,
  },
  {
    className: "hero-piece hero-tubes",
    src: "/images/hero/pipes.webp",
    alt: "Visuel illustratif de tubes PPR",
    width: 983,
    height: 481,
  },
] as const;

export function HeroStage() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const desktop = window.matchMedia("(min-width: 1100px)");
    let frame = 0;

    const update = () => {
      if (motion.matches || !desktop.matches) {
        node.style.setProperty("--shift", "0px");
        return;
      }
      const shift = Math.min(window.scrollY, 520) * 0.035;
      node.style.setProperty("--shift", `${shift}px`);
    };

    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    motion.addEventListener("change", update);
    desktop.addEventListener("change", update);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      motion.removeEventListener("change", update);
      desktop.removeEventListener("change", update);
    };
  }, []);

  return (
    <div className="hero-visual">
      <div ref={ref} className="hero-stage">
        {pieces.map((piece) => (
          <span key={piece.src} className={piece.className}>
            <span className="hero-float">
              <Image
                src={piece.src}
                alt={piece.alt}
                width={piece.width}
                height={piece.height}
                sizes="(min-width: 1100px) 340px, 48vw"
                priority
              />
            </span>
          </span>
        ))}
      </div>
      <div className="hero-callouts">
        <p className="hero-callout hero-callout-1">
          <span>[1]</span>
          <strong>Bernoussi</strong>
          <span>Magasin à Casablanca</span>
        </p>
        <p className="hero-callout hero-callout-2">
          <span>[2]</span>
          <strong>Professionnels</strong>
          <span>Clientèle au Maroc</span>
        </p>
        <p className="hero-callout hero-callout-3">
          <span>[3]</span>
          <strong>Devis</strong>
          <span>Établi sur demande</span>
        </p>
        <p className="hero-callout hero-callout-4">
          <span>[4]</span>
          <strong>Catalogue</strong>
          <span>Consultation, sans vente en ligne</span>
        </p>
      </div>
    </div>
  );
}
