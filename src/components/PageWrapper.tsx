"use client";

import { useEffect, useRef, PropsWithChildren } from "react";
import gsap from "gsap";

export default function PageWrapper({ children }: PropsWithChildren) {
  const ref = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    // simple entrance animation
    gsap.fromTo(
      el,
      { y: 10, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.6, ease: "power3.out" }
    );

    return () => {
      gsap.killTweensOf(el);
    };
  }, []);

  return (
    <div ref={ref} style={{ willChange: "transform, opacity" }}>
      {children}
    </div>
  );
}
