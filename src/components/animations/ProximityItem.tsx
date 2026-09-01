"use client";
import { motion } from "framer-motion";
import { useProximity } from "@/hooks/useProximity";

interface ProximityItemProps {
    children: React.ReactNode;
    radius?: number;
    maxScale?: number;
    className?: string;
}

export function ProximityItem ({
    children,
    radius = 150,
    maxScale = 1.15,
    className,
}: ProximityItemProps) {
    const { ref, proximity } = useProximity<HTMLDivElement>(radius);

    return (
        <motion.div
            ref={ref}
            animate={{ scale: 1 + proximity * (maxScale - 1) }}
            transition={{ type: "spring", stiffness: 250, damping: 20 }}
        >
            {children}
        </motion.div>
    );
}