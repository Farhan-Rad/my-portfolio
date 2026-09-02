"use client";
import { useEffect, useRef, useState } from "react";
import { useMousePosition } from "@/components/animations/MouseProximityProvider";

export function useProximity<T extends HTMLElement>(radius = 150) {
  const ref = useRef<T>(null);
  const mouseRef = useMousePosition();
  const [proximity, setProximity] = useState(0); // 0 = jauh, 1 = pas di tengah elemen

  useEffect(() => {
    let raf: number;
    const loop = () => {
      if (ref.current) {
        const rect = ref.current.getBoundingClientRect();
        const cx = rect.left + rect.width / 2;
        const cy = rect.top + rect.height / 2;
        const dx = mouseRef.current.x - cx;
        const dy = mouseRef.current.y - cy;
        const dist = Math.sqrt(dx * dx + dy * dy);
        const p = Math.max(0, 1 - dist / radius);
        setProximity(p);
      }
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, [radius, mouseRef]);

  return { ref, proximity };
}
