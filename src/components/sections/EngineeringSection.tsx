"use client";

import React, { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  CheckCircle2,
  Cpu,
  Database,
  Radio,
  Server,
  Shield,
  Workflow,
} from "lucide-react";
import { ENGINEERING_DIAGRAMS, EngineeringDiagram } from "@/data/portfolioData";
import { Reveal } from "@/components/ui/Reveal";

const DIAGRAM_ICONS: Record<string, React.ReactNode> = {
  "backend-api-architecture": <Server className="w-4 h-4" />,
  "websockets-realtime": <Radio className="w-4 h-4" />,
  "redis-bullmq": <Workflow className="w-4 h-4" />,
  "database-design": <Database className="w-4 h-4" />,
  "janus-video-streaming": <Cpu className="w-4 h-4" />,
  "auth-scalability": <Shield className="w-4 h-4" />,
};

export const EngineeringSection: React.FC = () => {
  const prefersReducedMotion = useReducedMotion();
  const [activeDiagramId, setActiveDiagramId] = useState(
    ENGINEERING_DIAGRAMS[0].id
  );
  const [selectedNodeId, setSelectedNodeId] = useState(
    ENGINEERING_DIAGRAMS[0].nodes[0].id
  );

  const activeDiagram: EngineeringDiagram =
    ENGINEERING_DIAGRAMS.find((d) => d.id === activeDiagramId) ||
    ENGINEERING_DIAGRAMS[0];

  const activeNode =
    activeDiagram.nodes.find((n) => n.id === selectedNodeId) ||
    activeDiagram.nodes[0];

  const handleSelectDiagram = (diagram: EngineeringDiagram) => {
    setActiveDiagramId(diagram.id);
    setSelectedNodeId(diagram.nodes[0].id);
  };

  return (
    <section
      id="engineering"
      aria-label="Engineering Architecture Diagrams"
      className="min-h-full bg-canvas-alt text-ink py-12 sm:py-16"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8 space-y-10">
        {/* Header */}
        <Reveal className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end border-b border-edge pb-8">
          <div className="lg:col-span-7 space-y-3">
            <span className="font-mono text-xs font-bold uppercase tracking-widest text-brand block">
              06 · Systems &amp; Architecture
            </span>
            <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-ink">
              How Systems Fit Together.
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="text-sm sm:text-base text-ink-muted leading-relaxed">
              Interactive diagrams breaking down architectures I&apos;ve built and worked with—select
              any topic and click nodes in the schematic to inspect decisions and tradeoffs.
            </p>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Topic Selector */}
          <div className="lg:col-span-4 space-y-2.5" data-no-swipe="true">
            <span className="font-mono text-[11px] uppercase tracking-wider text-ink-muted block mb-2">
              Select Architecture Topic
            </span>
            {ENGINEERING_DIAGRAMS.map((diagram, idx) => {
              const isSelected = diagram.id === activeDiagram.id;
              return (
                <button
                  key={diagram.id}
                  type="button"
                  onClick={() => handleSelectDiagram(diagram)}
                  className={`w-full text-left p-4 rounded-lg border transition-all duration-200 ${
                    isSelected
                      ? "bg-brand border-brand text-surface shadow-xs"
                      : "bg-surface border-edge text-ink hover:border-brand hover:-translate-y-0.5"
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`inline-flex items-center gap-2 font-mono text-[11px] font-semibold ${
                        isSelected ? "text-sandgold" : "text-brand"
                      }`}
                    >
                      {DIAGRAM_ICONS[diagram.id]}
                      <span>0{idx + 1}</span>
                    </span>
                    <span
                      className={`font-mono text-[10px] ${
                        isSelected ? "text-surface/80" : "text-ink-muted"
                      }`}
                    >
                      {diagram.category}
                    </span>
                  </div>
                  <p className="mt-1.5 text-sm font-bold">{diagram.title}</p>
                </button>
              );
            })}
          </div>

          {/* Right Interactive Schematic Canvas */}
          <div className="lg:col-span-8 space-y-6">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeDiagram.id}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={prefersReducedMotion ? undefined : { opacity: 0, y: -10 }}
                transition={{ duration: 0.24 }}
                className="rounded-xl border border-edge bg-surface p-5 sm:p-7 space-y-6 shadow-xs"
              >
                {/* Diagram Header */}
                <div className="space-y-2 border-b border-edge pb-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-mono text-xs text-brand font-semibold">
                      {activeDiagram.subtitle}
                    </span>
                    <span className="font-mono text-[11px] px-2.5 py-0.5 rounded border border-edge bg-canvas text-clay font-medium">
                      {activeDiagram.contextTag}
                    </span>
                  </div>
                  <h3 className="text-xl sm:text-2xl font-extrabold text-ink">
                    {activeDiagram.title}
                  </h3>
                  <p className="text-sm text-ink-muted leading-relaxed">
                    {activeDiagram.description}
                  </p>
                </div>

                {/* Flow Pipeline Strip */}
                <div className="flex flex-wrap items-center gap-2 text-[11px] font-mono text-ink">
                  {activeDiagram.flowSteps.map((step, i) => (
                    <React.Fragment key={step}>
                      <span className="px-2.5 py-1 rounded border border-edge bg-canvas">
                        {step}
                      </span>
                      {i < activeDiagram.flowSteps.length - 1 && (
                        <ArrowRight className="w-3.5 h-3.5 text-brand shrink-0" />
                      )}
                    </React.Fragment>
                  ))}
                </div>

                {/* Interactive Diagram Nodes Grid */}
                <div className="space-y-2" data-no-swipe="true">
                  <span className="font-mono text-[11px] uppercase tracking-wider text-ink-muted block">
                    Interactive System Nodes · Click a node to inspect
                  </span>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {activeDiagram.nodes.map((node, index) => {
                      const isNodeSelected = node.id === activeNode.id;
                      return (
                        <button
                          key={node.id}
                          type="button"
                          onClick={() => setSelectedNodeId(node.id)}
                          className={`text-left p-4 rounded-lg border transition-all duration-200 ${
                            isNodeSelected
                              ? "border-brand bg-brand-soft shadow-xs"
                              : "border-edge bg-canvas hover:border-brand/60 hover:-translate-y-0.5"
                          }`}
                        >
                          <div className="flex items-center justify-between gap-2 mb-1.5">
                            <span className="font-mono text-[10px] uppercase tracking-wider text-clay font-bold">
                              0{index + 1} · {node.layer}
                            </span>
                            <span className="font-mono text-[10px] text-brand font-medium">
                              {node.protocol}
                            </span>
                          </div>
                          <p className="text-sm font-bold text-ink">
                            {node.label}
                          </p>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Selected Node Details Inspector (Deep Botanical Contrast Card) */}
                <div className="p-5 rounded-lg border border-slatepanel-border bg-slatepanel text-surface space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-mono text-xs font-bold text-sandgold uppercase tracking-wider">
                      Node Inspection: {activeNode.label}
                    </span>
                    <span className="font-mono text-[11px] text-edge">
                      {activeNode.protocol}
                    </span>
                  </div>
                  <p className="text-xs sm:text-sm text-surface leading-relaxed">
                    {activeNode.summary}
                  </p>
                  <div className="space-y-1.5 pt-1">
                    {activeNode.decisions.map((decision, idx) => (
                      <div
                        key={idx}
                        className="flex items-start gap-2 text-xs text-edge"
                      >
                        <CheckCircle2 className="w-3.5 h-3.5 text-sandgold shrink-0 mt-0.5" />
                        <span>{decision}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* System Tradeoffs */}
                <div className="pt-3 border-t border-edge space-y-2">
                  <span className="font-mono text-[11px] uppercase tracking-wider text-ink-muted block">
                    Engineering Tradeoffs Considered
                  </span>
                  {activeDiagram.tradeoffs.map((tradeoff, idx) => (
                    <p
                      key={idx}
                      className="text-xs sm:text-sm text-ink leading-relaxed"
                    >
                      • {tradeoff}
                    </p>
                  ))}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
};
