"use client";

import Image from "next/image";
import Link from "next/link";
import { useLayoutEffect, useRef } from "react";
import "./showcase.css";

type ShowcaseCategory = {
  id: string;
  name: string;
};

type ShowcaseSector = {
  id: string;
  name: string;
  text: string;
  categories: ShowcaseCategory[];
};

type ShowcasePiece = {
  src: string;
  alt: string;
  width: number;
  height: number;
  className: string;
  start: number;
  end: number;
  fromX: number;
  fromY: number;
  fromR: number;
  fromS: number;
  depth: number;
};

const scenes: Record<string, { layout: string; pieces: ShowcasePiece[] }> = {
  "chauffage-eau-chaude": {
    layout: "showcase-scene-heat",
    pieces: [
      {
        src: "/images/showcase/boiler.webp",
        alt: "Visuel illustratif d'une chaudière électrique",
        width: 641,
        height: 986,
        className: "showcase-boiler",
        start: 0.02,
        end: 0.46,
        fromX: -7,
        fromY: -58,
        fromR: -8,
        fromS: 0.9,
        depth: 1,
      },
      {
        src: "/images/showcase/cylinder.webp",
        alt: "Visuel illustratif d'un ballon d'eau chaude",
        width: 508,
        height: 1038,
        className: "showcase-cylinder",
        start: 0.12,
        end: 0.56,
        fromX: 5,
        fromY: -72,
        fromR: 6,
        fromS: 0.88,
        depth: 1.08,
      },
      {
        src: "/images/showcase/vessel.webp",
        alt: "Visuel illustratif d'un vase d'expansion",
        width: 580,
        height: 1038,
        className: "showcase-vessel",
        start: 0.22,
        end: 0.66,
        fromX: 9,
        fromY: -44,
        fromR: 9,
        fromS: 0.86,
        depth: 0.9,
      },
    ],
  },
  pompage: {
    layout: "showcase-scene-pump",
    pieces: [
      {
        src: "/images/showcase/circulator.webp",
        alt: "Visuel illustratif d'un circulateur",
        width: 941,
        height: 804,
        className: "showcase-circulator",
        start: 0.04,
        end: 0.5,
        fromX: -8,
        fromY: -52,
        fromR: -7,
        fromS: 0.9,
        depth: 1,
      },
      {
        src: "/images/showcase/lift-pump.webp",
        alt: "Visuel illustratif d'une pompe de relevage",
        width: 598,
        height: 1002,
        className: "showcase-lift",
        start: 0.16,
        end: 0.62,
        fromX: 7,
        fromY: -66,
        fromR: 5,
        fromS: 0.87,
        depth: 1.06,
      },
    ],
  },
  reseaux: {
    layout: "showcase-scene-network",
    pieces: [
      {
        src: "/images/showcase/pipes.webp",
        alt: "Visuel illustratif de tubes PPR",
        width: 1179,
        height: 597,
        className: "showcase-pipes",
        start: 0.02,
        end: 0.48,
        fromX: -3,
        fromY: -40,
        fromR: -4,
        fromS: 0.92,
        depth: 0.94,
      },
      {
        src: "/images/showcase/fittings.webp",
        alt: "Visuel illustratif de raccords PPR",
        width: 1042,
        height: 541,
        className: "showcase-fittings",
        start: 0.14,
        end: 0.58,
        fromX: -6,
        fromY: -54,
        fromR: 7,
        fromS: 0.88,
        depth: 1,
      },
      {
        src: "/images/showcase/elbow.webp",
        alt: "Visuel illustratif d'un coude PPR",
        width: 768,
        height: 636,
        className: "showcase-elbow",
        start: 0.24,
        end: 0.68,
        fromX: 8,
        fromY: -62,
        fromR: -11,
        fromS: 0.86,
        depth: 1.1,
      },
    ],
  },
  "salle-de-bain": {
    layout: "showcase-scene-bath",
    pieces: [
      {
        src: "/images/showcase/vanity.webp",
        alt: "Visuel illustratif d'un meuble vasque",
        width: 652,
        height: 708,
        className: "showcase-vanity",
        start: 0.04,
        end: 0.52,
        fromX: -5,
        fromY: -50,
        fromR: 4,
        fromS: 0.9,
        depth: 1,
      },
      {
        src: "/images/showcase/cabinet.webp",
        alt: "Visuel illustratif d'une colonne de salle de bain",
        width: 577,
        height: 1033,
        className: "showcase-cabinet",
        start: 0.14,
        end: 0.62,
        fromX: 6,
        fromY: -68,
        fromR: -5,
        fromS: 0.88,
        depth: 1.05,
      },
    ],
  },
};

function clamp(value: number, min: number, max: number) {
  return Math.min(max, Math.max(min, value));
}

function easeOutCubic(value: number) {
  return 1 - (1 - value) ** 3;
}

export function CategoryShowcase({ sectors }: { sectors: ShowcaseSector[] }) {
  const rootRef = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const compact = window.matchMedia("(max-width: 899px)");
    const phone = window.matchMedia("(max-width: 639px)");
    const sceneNodes = [...root.querySelectorAll<HTMLElement>(".showcase-scene")];
    let frame = 0;

    const clearMotion = () => {
      root.classList.remove("is-live");
      for (const scene of sceneNodes) {
        scene.style.removeProperty("--scene");
        for (const piece of scene.querySelectorAll<HTMLElement>(".showcase-piece")) {
          piece.style.transform = "";
          piece.style.opacity = "";
        }
        const copy = scene.querySelector<HTMLElement>(".showcase-copy");
        if (copy) {
          copy.style.opacity = "";
          copy.style.transform = "";
        }
      }
    };

    const update = () => {
      if (motion.matches) {
        clearMotion();
        return;
      }

      root.classList.add("is-live");
      const header = document.querySelector(".site-header")?.getBoundingClientRect().height ?? 72;
      const viewH = window.innerHeight;
      const mobile = compact.matches;
      const narrow = phone.matches;

      for (const scene of sceneNodes) {
        const rect = scene.getBoundingClientRect();
        const begin = viewH * 0.94;
        const settleTop = header + viewH * 0.08;
        const progress = clamp((begin - rect.top) / Math.max(1, begin - settleTop), 0, 1);
        scene.style.setProperty("--scene", progress.toFixed(4));

        for (const piece of scene.querySelectorAll<HTMLElement>(".showcase-piece")) {
          const start = Number(piece.dataset.start ?? 0);
          const end = Number(piece.dataset.end ?? 0.5);
          const local = easeOutCubic(clamp((progress - start) / Math.max(0.001, end - start), 0, 1));
          const fromY = Number(piece.dataset.fromY ?? -48) * (narrow ? 0.26 : mobile ? 0.42 : 1);
          const fromX = Number(piece.dataset.fromX ?? 0) * (narrow ? 0.16 : mobile ? 0.28 : 1);
          const fromR = Number(piece.dataset.fromR ?? 0) * (narrow ? 0.14 : mobile ? 0.22 : 1);
          const fromS = Number(piece.dataset.fromS ?? 0.9);
          const depth = Number(piece.dataset.depth ?? 1);
          const y = (1 - local) * fromY * depth;
          const x = (1 - local) * fromX;
          const rotate = (1 - local) * fromR;
          const scale = fromS + (1 - fromS) * local;
          piece.style.transform = `translate3d(${x}vw, ${y}vh, 0) rotate(${rotate}deg) scale(${scale})`;
          piece.style.opacity = String(clamp(local * 1.45, 0, 1));
        }

        const copy = scene.querySelector<HTMLElement>(".showcase-copy");
        if (copy) {
          const local = easeOutCubic(clamp((progress - 0.14) / 0.32, 0, 1));
          copy.style.opacity = String(0.18 + 0.82 * local);
          copy.style.transform = `translate3d(0, ${(1 - local) * (narrow ? 8 : mobile ? 10 : 18)}px, 0)`;
        }
      }
    };

    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    motion.addEventListener("change", update);
    compact.addEventListener("change", update);
    phone.addEventListener("change", update);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      motion.removeEventListener("change", update);
      compact.removeEventListener("change", update);
      phone.removeEventListener("change", update);
    };
  }, []);

  return (
    <section ref={rootRef} className="showcase" aria-labelledby="titre-activites">
      <header className="showcase-lead">
        <p className="page-kicker">Activités</p>
        <h2 id="titre-activites">Les familles d&apos;équipements</h2>
        <p>
          Visuels illustratifs. Les photographies du catalogue restent la référence des articles.
        </p>
      </header>

      {sectors.map((sector, index) => {
        const scene = scenes[sector.id];
        if (!scene) return null;
        const reverse = index % 2 === 1;

        return (
          <article
            key={sector.id}
            className={`showcase-scene ${scene.layout}${reverse ? " is-reverse" : ""}`}
            id={sector.id}
          >
            <div className="showcase-pin">
              <div className="showcase-copy">
                <p className="showcase-index">{String(index + 1).padStart(2, "0")}</p>
                <h3>{sector.name}</h3>
                <p>{sector.text}</p>
                <ul className="showcase-links">
                  {sector.categories.map((category) => (
                    <li key={category.id}>
                      <Link href={`/nos-produits/${category.id}`}>{category.name}</Link>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="showcase-stage">
                {scene.pieces.map((piece) => (
                  <span
                    key={piece.src}
                    className={`showcase-piece ${piece.className}`}
                    data-start={piece.start}
                    data-end={piece.end}
                    data-from-x={piece.fromX}
                    data-from-y={piece.fromY}
                    data-from-r={piece.fromR}
                    data-from-s={piece.fromS}
                    data-depth={piece.depth}
                  >
                    <Image
                      src={piece.src}
                      alt={piece.alt}
                      width={piece.width}
                      height={piece.height}
                      sizes="(max-width: 899px) 46vw, 28vw"
                    />
                  </span>
                ))}
              </div>
            </div>
          </article>
        );
      })}
    </section>
  );
}
