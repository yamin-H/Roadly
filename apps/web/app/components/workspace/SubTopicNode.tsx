"use client";
import { NodeProps } from "@xyflow/react";
import { BaseNodeWrapper } from "./BaseNodeWrapper";

export function SubTopicNode({ id, data, selected, ...props }: NodeProps) {
  return (
    <BaseNodeWrapper 
      id={id} 
      selected={selected} 
      data={data} 
      {...props} 
      className="min-w-[150px] px-5 py-2.5 rounded-2xl border-dashed border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-950 shadow-sm overflow-hidden"
    >
      <div className="text-xs font-bold text-zinc-600 dark:text-zinc-300 text-center tracking-[0.05em] uppercase">
        {data.label as string || 'Subtopic'}
      </div>
    </BaseNodeWrapper>
  );
}