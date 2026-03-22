"use client";

import { memo } from "react";
import { motion } from "framer-motion";
import { buildSeamlessGradient } from "@/components/aesthetic-data";

function AestheticWheelComponent({ aesthetics, activeId }) {
  const gradient = buildSeamlessGradient(aesthetics);
  const activeAesthetic =
    aesthetics.find((aesthetic) => aesthetic.id === activeId) ?? aesthetics[0];

  return (
    <div className="hero-wheel-shell" aria-hidden="true">
      <div className="hero-wheel-halo" />
      <motion.div
        className="hero-wheel-rotation"
        animate={{ rotate: 360 }}
        transition={{ duration: 70, ease: "linear", repeat: Infinity }}
        style={{ backgroundImage: gradient }}
      >
        <div className="hero-wheel-sheen" />
      </motion.div>
      <div className="hero-wheel-core-glow" />
      <div
        className="hero-wheel-active-chip"
        style={{ "--chip-color": activeAesthetic.color }}
      >
        {activeAesthetic.name}
      </div>
    </div>
  );
}

export const AestheticWheel = memo(AestheticWheelComponent);
