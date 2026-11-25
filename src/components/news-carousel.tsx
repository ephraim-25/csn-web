"use client";

import Link from "next/link";
import { useRef, useState } from "react";

export type NewsItem = {
  id: string;
  titre: string;
  slug: string;
  resume: string | null;
  publieLe: string; // ISO
  imageUrl: string | null;
  urlExterne: string | null;
  source: string | null;
};

export function NewsCarousel({ items }: { items: NewsItem[] }) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);

  if (items.length === 0) return null;

  function scrollBy(dir: 1 | -1) {
    const el = trackRef.current;
    if (!el) return;
    const card = el.querySelector<HTMLElement>("[data-card]");
    const step = card ? card.offsetWidth + 16 : el.clientWidth * 0.8;
    el.scrollBy({ left: dir * step, behavior: "smooth" });
  }

  function onScroll() {
    const el = trackRef.current;
    if (!el) return;
    const card = el.querySelector<HTMLElement>("[data-card]");
    const step = card ? card.offsetWidth + 16 : 1;
    setIndex(Math.round(el.scrollLeft / step));
  }

  const btnCls =
    "inline-flex h-11 w-11 items-center justify-center rounded-[2px] border border-ink/20 bg-white text-ink transition-colors duration-200 ease-(--ease-out-quart) hover:border-primary hover:text-primary disabled:opacity-40";

  return (
    <div>
      <div
        ref={trackRef}
        onScroll={onScroll}
        className="flex snap-x snap-mandatory gap-4 overflow-x-auto pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        role="region"
        aria-label="Actualités — défilement manuel"
      >
        {items.map((a) => (
          <article
            key={a.id}
            data-card
            className="flex w-[85%] shrink-0 snap-start flex-col rounded-[2px] border border-ink/10 bg-white p-5 sm:w-[48%] lg:w-[31%]"
          >
            {a.imageUrl && (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={a.imageUrl}
                alt=""
                className="mb-3 h-36 w-full rounded-[2px] object-cover"
              />
            )}
            <p className="text-xs text-ink/60">
              {new Date(a.publieLe).toLocaleDateString("fr-FR", {
                day: "numeric",
                month: "long",
                year: "numeric",
              })}
              {a.source && (
                <span className="ml-2 font-semibold text-ink/40 uppercase">
                  {a.source}
                </span>
              )}
            </p>
            <h3 className="mt-1 font-display text-lg font-semibold text-primary">
              {a.urlExterne ? (
                <a
                  href={a.urlExterne}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-accent"
                >
                  {a.titre}
                </a>
              ) : (
                <Link
                  href={`/actualites/${a.slug}`}
                  className="transition-colors hover:text-accent"
                >
                  {a.titre}
                </Link>
              )}
            </h3>
            {a.resume && (
              <p className="mt-2 flex-1 text-sm text-ink/70">{a.resume}</p>
            )}
          </article>
        ))}
      </div>

      {items.length > 1 && (
        <div className="mt-4 flex items-center gap-3">
          <button
            type="button"
            onClick={() => scrollBy(-1)}
            disabled={index <= 0}
            aria-label="Actualités précédentes"
            className={btnCls}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M15 18l-6-6 6-6"/></svg>
          </button>
          <button
            type="button"
            onClick={() => scrollBy(1)}
            disabled={index >= items.length - 1}
            aria-label="Actualités suivantes"
            className={btnCls}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M9 18l6-6-6-6"/></svg>
          </button>
          <p className="text-xs text-ink/50" aria-hidden="true">
            {Math.min(index + 1, items.length)} / {items.length}
          </p>
        </div>
      )}
    </div>
  );
}
