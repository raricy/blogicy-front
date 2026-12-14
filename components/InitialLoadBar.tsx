"use client";

import {useEffect, useRef} from "react";

export default function InitialLoadBar({className}: {className: string}) {
  const bar = useRef<HTMLDivElement>(null);

  useEffect(() => {
    try {
      const key = "blogicy-load-chart-seen";
      if (sessionStorage.getItem(key)) return;
      sessionStorage.setItem(key, "1");
      bar.current?.setAttribute("data-animate", "");
    } catch {
      // Keep the final bar visible when session storage is unavailable.
    }
  }, []);

  return <div ref={bar} className={className} />;
}
