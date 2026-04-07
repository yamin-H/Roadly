"use client";

import { NodeProps } from "@xyflow/react";
import { BaseNodeWrapper } from "./BaseNodeWrapper";
import { Info } from "lucide-react";

export function LegendNode(props: NodeProps) {
  return (
    <BaseNodeWrapper {...props} className="min-w-[180px] bg-amber-50 dark:bg-amber-950/20 rounded-xl border-amber-200 dark:border-amber-900/50 shadow-sm border-l-4 border-l-amber-500 overflow-hidden">
      <div className="flex flex-col p-4 gap-3">
         <div className="flex items-center gap-2 text-[10px] font-black text-amber-600 dark:text-amber-500 uppercase tracking-[0.2em]">
            <Info size={14} className="opacity-70" />
            Legend
         </div>
         <div className="text-xs font-bold text-zinc-700 dark:text-zinc-200 leading-relaxed">
            {props.data.label as string || 'Use this area to explain symbols, colors or key concepts in your roadmap.'}
         </div>
      </div>
    </BaseNodeWrapper>
  );
}