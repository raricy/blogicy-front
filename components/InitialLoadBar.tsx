"use client";

import { useEffect, useRef } from "react";

const initialLoad = 100;
const finalLoad = 40;
const finalLabel = `≈${finalLoad}%`;

export default function InitialLoadBar({
  className,
  trackClassName,
}: {
  className: string;
  trackClassName: string;
}) {
  const bar = useRef<HTMLDivElement>(null);
  const number = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const fill = bar.current;
    const label = number.current;
    const chart = fill?.closest("figure");
    const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
    if (!fill || !label || !chart || reducedMotion.matches) return;

    const render = (load: number, done = false) => {
      fill.style.width = `${load}%`;
      label.textContent = done ? finalLabel : `${Math.ceil(load)}%`;
    };

    let start = 0;
    let frame = 0;

    function tick(now: number) {
      const progress = Math.min(1, Math.max(0, (now - start) / 1400));
      const remaining = (1 - progress) ** 3;
      render(finalLoad + (initialLoad - finalLoad) * remaining, progress === 1);
      if (progress < 1) frame = requestAnimationFrame(tick);
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting || entry.intersectionRatio < 0.5) return;
        observer.disconnect();
        if (reducedMotion.matches) return;

        try {
          const key = "blogicy-load-chart-seen";
          if (sessionStorage.getItem(key)) return;
          sessionStorage.setItem(key, "1");
        } catch {
          return;
        }

        render(initialLoad);
        start = performance.now();
        frame = requestAnimationFrame(tick);
      },
      { threshold: 0.5 },
    );
    observer.observe(chart);

    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <>
      <div className={trackClassName} aria-hidden="true">
        <div
          ref={bar}
          className={className}
          style={{ width: `${finalLoad}%` }}
        />
      </div>
      <strong>
        <span ref={number} aria-hidden="true">
          {finalLabel}
        </span>
        <span className="sr-only">Approximately {finalLoad}%</span>
      </strong>
    </>
  );
}
