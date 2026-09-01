"use client";
import { createContext, useContext, useEffect, useRef, useState } from "react";

type MousePos = { x: number; y: number };

const MouseContext =  createContext<React.MutableRefObject<MousePos> | null>(null);

export function MouseProximityProvider ({ children }: { children: React.ReactNode }) {
    const mouseRef = useRef<MousePos>({ x: -9999, y: -9999 });

    useEffect(() => {
        const handleMove = (e: PointerEvent) => {
            mouseRef.current = { x: e.clientX, y: e.clientY };
        };
        window.addEventListener("pointermove", handleMove);
        return () => {
            window.removeEventListener("pointermove", handleMove);
        };
    }, []);

    return (
        <MouseContext.Provider value={mouseRef}>
            {children}
        </MouseContext.Provider>
    );
}

export function useMousePosition() {
    const ctx = useContext(MouseContext);
    if (!ctx) throw new Error("useMousePosition must be used within a MouseProximityProvider");
    return ctx.current;
}