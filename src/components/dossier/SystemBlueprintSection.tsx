'use client';

import React, { useState } from 'react';
import { SYSTEM_BLUEPRINT_NODES } from '@/data/portfolioData';
import { BlueprintNode } from '@/types';
import {
  Monitor,
  ShieldCheck,
  Split,
  Server,
  Radio,
  Zap,
  Database,
  Cpu,
  ArrowRight,
  Activity,
  CheckCircle2,
  Layers,
} from 'lucide-react';

const NODE_ICONS: Record<string, React.ReactNode> = {
  Monitor: <Monitor className="w-5 h-5 text-blue-400" />,
  ShieldCheck: <ShieldCheck className="w-5 h-5 text-cyan-400" />,
  Split: <Split className="w-5 h-5 text-amber-400" />,
  Server: <Server className="w-5 h-5 text-emerald-400" />,
  Radio: <Radio className="w-5 h-5 text-purple-400" />,
  Zap: <Zap className="w-5 h-5 text-yellow-400" />,
  Database: <Database className="w-5 h-5 text-sky-400" />,
  Cpu: <Cpu className="w-5 h-5 text-rose-400" />,
};

export const SystemBlueprintSection: React.FC = () => {
  const [selectedNode, setSelectedNode] = useState<BlueprintNode>(SYSTEM_BLUEPRINT_NODES[0]);

  return (
    <div id="blueprint" className="space-y-6">
      {/* Section Sub-Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 border-b-2 border-slate-900/10">
        <div>
          <span className="font-mono text-[10px] font-bold tracking-widest text-slate-400 uppercase">
            DOCUMENT SECTION // 05
          </span>
          <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight">
            ENGINEERING BLUEPRINT: SCALABLE MERN & REAL-TIME SYSTEM ARCHITECTURE
          </h2>
        </div>
        <div className="stamp-blue">
          <Activity className="w-3.5 h-3.5" />
          <span>SCHEMATIC DIAGRAM</span>
        </div>
      </div>

      {/* Blueprint Visual Drafting Canvas */}
      <div className="blueprint-panel p-5 sm:p-8 text-slate-100 shadow-xl relative overflow-hidden">
        {/* Technical Blueprint Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-5 border-b border-blue-900/80 mb-6 font-mono text-xs">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-blue-400 animate-ping" />
            <span className="text-blue-300 font-bold uppercase tracking-wider">
              TOPOLOGY // HIGH-CONCURRENCY MERN + SOCKET.IO STREAMING PIPELINE
            </span>
          </div>
          <span className="text-blue-400/80 text-[11px]">
            INTERACTIVE: HOVER OR TAP ANY TIER TO INSPECT
          </span>
        </div>

        {/* Visual Node Flow Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 mb-8">
          {SYSTEM_BLUEPRINT_NODES.map((node, index) => {
            const isSelected = selectedNode.id === node.id;

            return (
              <button
                key={node.id}
                onMouseEnter={() => setSelectedNode(node)}
                onClick={() => setSelectedNode(node)}
                className={`relative p-3.5 rounded-xl text-left transition-all cursor-pointer border ${
                  isSelected
                    ? 'bg-blue-950/90 border-blue-400 shadow-lg shadow-blue-500/20 scale-[1.02]'
                    : 'bg-[#0f1d38]/80 hover:bg-[#14264a] border-blue-900/60'
                }`}
              >
                {/* Protocol Badge */}
                <div className="flex items-center justify-between gap-1 mb-2 font-mono text-[9px]">
                  <span className="text-blue-300 font-bold">{node.type}</span>
                  <span className="text-emerald-400 bg-emerald-950/60 px-1.5 py-0.2 rounded border border-emerald-800">
                    {node.latency}
                  </span>
                </div>

                {/* Node Icon & Name */}
                <div className="flex items-center gap-2.5">
                  <div className="p-2 rounded-lg bg-blue-950 border border-blue-800 shrink-0">
                    {NODE_ICONS[node.iconName]}
                  </div>
                  <div>
                    <h3 className="font-mono text-xs font-bold text-white leading-tight">
                      {node.name}
                    </h3>
                    <p className="font-mono text-[10px] text-blue-300 truncate max-w-[110px] sm:max-w-[130px]">
                      {node.tech}
                    </p>
                  </div>
                </div>

                {/* Active Indicator Arrow */}
                {isSelected && (
                  <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-3 h-3 bg-blue-400 rotate-45" />
                )}
              </button>
            );
          })}
        </div>

        {/* Selected Node Live Telemetry & Inspector Panel */}
        <div className="p-5 sm:p-6 rounded-xl bg-[#091122] border-2 border-blue-500/60 shadow-inner">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-blue-900/80 mb-4">
            <div className="flex items-center gap-3">
              <div className="p-2.5 rounded-lg bg-blue-900/50 border border-blue-600">
                {NODE_ICONS[selectedNode.iconName]}
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h4 className="font-mono text-base font-bold text-white">
                    {selectedNode.name}
                  </h4>
                  <span className="font-mono text-[10px] font-bold bg-blue-600 text-white px-2 py-0.5 rounded">
                    PROTOCOL: {selectedNode.protocol}
                  </span>
                </div>
                <p className="font-mono text-xs text-blue-300">
                  Technology: <strong className="text-white">{selectedNode.tech}</strong>
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2 font-mono text-xs text-emerald-400 self-start sm:self-auto bg-emerald-950/80 px-3 py-1.5 rounded border border-emerald-700">
              <Activity className="w-3.5 h-3.5" />
              <span>Target Latency: {selectedNode.latency}</span>
            </div>
          </div>

          {/* Role & Rationale */}
          <div className="mb-4">
            <span className="font-mono text-[11px] font-bold text-blue-400 uppercase tracking-wider block mb-1">
              ARCHITECTURAL RESPONSIBILITY:
            </span>
            <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">
              {selectedNode.role}
            </p>
          </div>

          {/* Technical Specifications */}
          <div>
            <span className="font-mono text-[11px] font-bold text-blue-400 uppercase tracking-wider block mb-2">
              TECHNICAL SPECIFICATIONS & SAFEGUARDS:
            </span>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs">
              {selectedNode.details.map((detail, idx) => (
                <div
                  key={idx}
                  className="flex items-start gap-2 p-2.5 rounded bg-blue-950/50 border border-blue-900 text-slate-300"
                >
                  <CheckCircle2 className="w-3.5 h-3.5 text-blue-400 shrink-0 mt-0.5" />
                  <span>{detail}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
