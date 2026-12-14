"use client";

import { useCallback, useEffect, useRef, type ReactNode } from "react";

export default function Disclosure({
  className,
  label,
  children,
}: {
  className: string;
  label: ReactNode;
  children: ReactNode;
}) {
  const disclosure = useRef<HTMLDetailsElement>(null);
  const summary = useRef<HTMLElement>(null);
  const closeTimer = useRef<number | undefined>(undefined);

  const finishClose = useCallback(() => {
    const details = disclosure.current;
    if (!details?.hasAttribute("data-closing")) return;
    window.clearTimeout(closeTimer.current);
    details.open = false;
    details.removeAttribute("data-closing");
  }, []);

  const close = useCallback(() => {
    const details = disclosure.current;
    if (!details?.open || details.hasAttribute("data-closing")) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      details.open = false;
      return;
    }

    details.setAttribute("data-closing", "");
    closeTimer.current = window.setTimeout(finishClose, 250);
  }, [finishClose]);

  useEffect(() => {
    function closeOutside(event: PointerEvent) {
      const details = disclosure.current;
      if (
        details?.open &&
        event.target instanceof Node &&
        !details.contains(event.target)
      ) {
        close();
      }
    }

    document.addEventListener("pointerdown", closeOutside);
    return () => {
      document.removeEventListener("pointerdown", closeOutside);
      window.clearTimeout(closeTimer.current);
    };
  }, [close]);

  return (
    <details
      ref={disclosure}
      className={className}
      onAnimationEnd={(event) => {
        if (event.animationName === "disclosure-exit") finishClose();
      }}
      onKeyDown={(event) => {
        if (event.key === "Escape" && event.currentTarget.open) {
          event.preventDefault();
          summary.current?.focus();
          close();
        }
      }}
    >
      <summary
        ref={summary}
        onClick={(event) => {
          const details = disclosure.current;
          if (!details?.open) return;
          event.preventDefault();
          if (details.hasAttribute("data-closing")) {
            window.clearTimeout(closeTimer.current);
            details.removeAttribute("data-closing");
            return;
          }
          close();
        }}
      >
        {label}
      </summary>
      {children}
    </details>
  );
}
