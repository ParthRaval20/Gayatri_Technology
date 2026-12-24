"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import { watchScrollMotion } from "@/lib/motion-preference";

export default function ScrollMotion() {
  const pathname = usePathname();
  const progress = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const bar = progress.current;
    if (bar) return watchScrollMotion(bar);
  }, [pathname]);

  return (
    <div
      ref={progress}
      aria-hidden="true"
      className="pointer-events-none fixed inset-x-0 top-0 z-[60] h-[3px] origin-left bg-accent-light motion-reduce:hidden print:hidden"
      style={{ transform: "scaleX(0)" }}
    />
  );
}
