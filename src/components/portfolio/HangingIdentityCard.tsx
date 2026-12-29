"use client";

import React, { useRef, useState } from "react";
import {
  motion,
  useMotionValue,
  useMotionValueEvent,
  useReducedMotion,
  useSpring,
  useTransform,
  useVelocity,
} from "framer-motion";
import { ArrowUpRight, MapPin, ShieldCheck } from "lucide-react";
import { PERSONAL_INFO } from "@/data/portfolioData";

export const HangingIdentityCard: React.FC = () => {
  const prefersReducedMotion = useReducedMotion();
  const [isGrabbed, setIsGrabbed] = useState(false);

  const cardContainerRef = useRef<HTMLDivElement>(null);
  const cordMainPathRef = useRef<SVGPathElement>(null);
  const cordInnerPathRef = useRef<SVGPathElement>(null);
  const anchorRingRef = useRef<SVGCircleElement>(null);

  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const vx = useVelocity(x);
  const smoothVx = useSpring(vx, { stiffness: 280, damping: 26 });

  const rotateZ = useTransform([x, smoothVx], ([latestX, latestVx]) => {
    if (prefersReducedMotion) return 0;
    const xVal = latestX as number;
    const vxVal = latestVx as number;
    const angle = -xVal * 0.115 + Math.max(-12, Math.min(12, vxVal * 0.01));
    return Math.max(-26, Math.min(26, angle));
  });

  const rotateY = useTransform(x, [-120, 120], [18, -18]);
  const rotateX = useTransform(y, [-50, 150], [-14, 16]);

  const sheenBackground = useTransform(
    [x, y],
    ([latestX, latestY]) =>
      `radial-gradient(circle at ${50 + (latestX as number) * 0.25}% ${
        32 + (latestY as number) * 0.2
      }%, var(--sheen-badge), transparent 58%)`
  );

  const updateCordGeometry = (latestX: number, latestY: number) => {
    const originX = 160;
    const originY = 4;
    const restLength = 92;

    const endX = originX + latestX;
    const endY = Math.max(22, restLength + latestY);

    const slackBonus = latestY < 0 ? Math.abs(latestY) * 0.35 : 0;
    const ctrlX = originX + latestX * 0.42;
    const ctrlY = (originY + endY) * 0.5 + slackBonus;

    const d = `M ${originX} ${originY} Q ${ctrlX} ${ctrlY} ${endX} ${endY}`;

    const dist = Math.hypot(endX - originX, endY - originY);
    const stretchFactor = Math.max(0, (dist - restLength) / 140);
    const outerWidth = Math.max(8, 12 - stretchFactor * 3.5);
    const innerWidth = Math.max(2, 3.5 - stretchFactor * 1.1);

    if (cordMainPathRef.current) {
      cordMainPathRef.current.setAttribute("d", d);
      cordMainPathRef.current.setAttribute("stroke-width", outerWidth.toFixed(2));
    }
    if (cordInnerPathRef.current) {
      cordInnerPathRef.current.setAttribute("d", d);
      cordInnerPathRef.current.setAttribute("stroke-width", innerWidth.toFixed(2));
    }
    if (anchorRingRef.current) {
      anchorRingRef.current.setAttribute("cx", endX.toFixed(2));
      anchorRingRef.current.setAttribute("cy", endY.toFixed(2));
    }
  };

  useMotionValueEvent(x, "change", (latestX) => {
    updateCordGeometry(latestX, y.get());
  });

  useMotionValueEvent(y, "change", (latestY) => {
    updateCordGeometry(x.get(), latestY);
  });

  return (
    <div
      ref={cardContainerRef}
      data-no-swipe="true"
      className="relative flex flex-col items-center select-none w-full max-w-[330px] mx-auto pt-2"
      style={{ perspective: "1000px" }}
    >
      {/* Top Ceiling Anchor Bracket */}
      <div className="relative z-20 flex flex-col items-center">
        <div className="w-16 h-2.5 rounded-full bg-brand border border-slatepanel shadow-xs flex items-center justify-center">
          <div className="w-6 h-1 rounded-full bg-sandgold" />
        </div>
      </div>

      {/* Dynamic Stretchable SVG Lanyard Cord (Botanical Green Ribbon + Sand Gold Thread) */}
      <div className="relative w-[320px] h-[94px] -mt-1 pointer-events-none z-10 overflow-visible">
        <svg
          viewBox="0 0 320 110"
          className="w-full h-full overflow-visible"
          aria-hidden="true"
        >
          <path
            ref={cordMainPathRef}
            d="M 160 4 Q 160 48 160 92"
            fill="none"
            stroke="rgb(var(--color-brand))"
            strokeWidth="12"
            strokeLinecap="round"
          />
          <path
            ref={cordInnerPathRef}
            d="M 160 4 Q 160 48 160 92"
            fill="none"
            stroke="rgb(var(--color-sandgold))"
            strokeWidth="3.5"
            strokeDasharray="6 4"
            strokeLinecap="round"
          />
          <circle
            cx="160"
            cy="6"
            r="4.5"
            fill="rgb(var(--color-sandgold))"
            stroke="rgb(var(--color-ink))"
            strokeWidth="1.5"
          />
          <circle
            ref={anchorRingRef}
            cx="160"
            cy="92"
            r="6"
            fill="rgb(var(--color-canvas-alt))"
            stroke="rgb(var(--color-ink))"
            strokeWidth="2"
          />
        </svg>
      </div>

      {/* Draggable Spring-Physics Physical Card */}
      <motion.div
        data-no-swipe="true"
        drag={!prefersReducedMotion}
        dragSnapToOrigin
        dragConstraints={{ top: -35, bottom: 135, left: -120, right: 120 }}
        dragElastic={0.42}
        dragTransition={{ bounceStiffness: 340, bounceDamping: 19, power: 0.2 }}
        onDragStart={() => setIsGrabbed(true)}
        onDragEnd={() => setIsGrabbed(false)}
        onPointerDown={(e) => e.stopPropagation()}
        onTouchStart={(e) => e.stopPropagation()}
        whileHover={prefersReducedMotion ? undefined : { y: -3 }}
        whileTap={prefersReducedMotion ? undefined : { scale: 0.99 }}
        style={{
          x,
          y,
          rotateZ,
          rotateX: prefersReducedMotion ? 0 : rotateX,
          rotateY: prefersReducedMotion ? 0 : rotateY,
          transformStyle: "preserve-3d",
          transformOrigin: "50% 0%",
        }}
        className={`relative z-20 -mt-3 w-[278px] sm:w-[298px] touch-none ${
          isGrabbed ? "cursor-grabbing" : "cursor-grab"
        }`}
        aria-label="Draggable developer identity badge for Mohit Sharma"
      >
        {/* Brushed Brass / Warm Metal Swivel Clip */}
        <div className="mx-auto w-14 h-5 rounded-t-md bg-gradient-to-b from-sandgold to-sandgold-dark border border-ink-muted shadow-sm flex items-center justify-center">
          <div className="w-7 h-1.5 rounded-full bg-ink" />
        </div>

        {/* Physical Warm Cream Card Body */}
        <div
          className="relative rounded-xl border border-edge-strong bg-surface overflow-hidden"
          style={{ boxShadow: "var(--shadow-card-badge)" }}
        >
          {/* Dynamic Light Sheen */}
          <motion.div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-10"
            style={{ background: sheenBackground }}
          />

          {/* Top Edge Botanical Accent Strip */}
          <div className="h-1.5 w-full bg-brand" />

          <div className="p-4 sm:p-5 space-y-4">
            {/* Slot Punch + Card Header */}
            <div className="flex items-center justify-between">
              <span className="font-mono text-[10px] uppercase tracking-widest text-ink-muted">
                MS · 2026
              </span>
              <div className="w-10 h-2 rounded-full bg-canvas border border-edge" />
              <span className="inline-flex items-center gap-1 font-mono text-[10px] text-brand font-semibold">
                <ShieldCheck className="w-3 h-3" />
                <span>DEV</span>
              </span>
            </div>

            {/* Profile Portrait */}
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-lg border border-edge bg-canvas-alt">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={PERSONAL_INFO.portraitImage}
                alt={`${PERSONAL_INFO.name} — ${PERSONAL_INFO.role}`}
                className="w-full h-full object-cover object-top pointer-events-none"
                draggable={false}
              />
              <div className="absolute top-2 right-2 px-2 py-0.5 rounded bg-canvas/95 border border-edge font-mono text-[9px] uppercase tracking-wider text-brand font-semibold">
                Full Stack
              </div>
            </div>

            {/* Identity Details */}
            <div className="space-y-1">
              <h2 className="text-lg font-extrabold tracking-tight text-ink">
                {PERSONAL_INFO.name}
              </h2>
              <p className="font-mono text-xs text-brand font-semibold">
                Full Stack Developer
              </p>
              <p className="font-mono text-[10px] text-ink-muted">
                React · Next.js · Node.js
              </p>
              <div className="flex items-center gap-1.5 text-[11px] font-mono text-ink-muted pt-1">
                <MapPin className="w-3 h-3 text-clay" />
                <span>{PERSONAL_INFO.location}</span>
              </div>
            </div>

            {/* Tactile Barcode & GitHub Strip */}
            <div className="pt-3 border-t border-edge flex items-center justify-between gap-2">
              <div className="flex items-end gap-[2px] h-5" aria-hidden="true">
                {[3, 1, 2, 4, 1, 3, 2, 1, 4, 2, 3, 1, 2, 4].map((w, i) => (
                  <span
                    key={i}
                    className="bg-ink-muted/55 block h-full"
                    style={{ width: `${w}px` }}
                  />
                ))}
              </div>
              <a
                href={PERSONAL_INFO.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                onPointerDown={(e) => e.stopPropagation()}
                className="inline-flex items-center gap-1 font-mono text-[10px] text-ink hover:text-brand font-medium transition-colors"
              >
                <span>@MohitProg</span>
                <ArrowUpRight className="w-3 h-3" />
              </a>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Subtle Interaction Caption */}
      <p className="mt-3 font-mono text-[10px] uppercase tracking-widest text-ink-muted">
        {isGrabbed ? "Release to snap back" : "Grab & pull badge"}
      </p>
    </div>
  );
};
