"use client";
import { useEffect, useRef, useState } from "react";
import { useMousePosition } from "@/components/MouseProximityProvider";

export function useProximity<T extends HTMLElement>(radius = 150) {
    const ref = useRef<T>(null);
    const mousePos = useMousePosition();
    const [proximity, setProximity] = useState(0);

    useEffect(() => {
        let raf: number;
        const loop = () => {
            if (ref.current) {
                const rect = ref.current?.getBoundingClientRect();
                const cx = rect.left + rect.width / 2;
                const cy = rect.top + rect.height / 2;
                const dx = mouseRef.current.x - cx;
                const dy = mouseRef.current.y - cy;
                const dist = Math.sqrt(dx * dx + dy * dx);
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