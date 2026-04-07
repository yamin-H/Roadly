"use client";

import { NodeProps } from "@xyflow/react";
import { BaseNodeWrapper } from "./BaseNodeWrapper";

export function LabelNode(props: NodeProps) {
  return (
    <BaseNodeWrapper {...props} className="min-w-[100px] px-3 py-1.5 bg-zinc-100 dark:bg-zinc-900 border-zinc-200 dark:border-zinc-800 rounded-full shadow-sm overflow-hidden">
      <div className="flex items-center gap-2">
        <div className="w-2 h-2 rounded-full bg-emerald-500 shadow-sm shadow-emerald-500/50" />
        <span className="text-[10px] font-black text-zinc-500 dark:text-zinc-400 uppercase tracking-[0.1em] leading-none">
          {props.data.label as string || 'Label'}
        </span>
      </div>
    </BaseNodeWrapper>
  );
}