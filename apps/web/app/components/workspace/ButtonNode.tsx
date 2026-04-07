"use client";

import { NodeProps, useReactFlow } from "@xyflow/react";
import { BaseNodeWrapper } from "./BaseNodeWrapper";
import { ExternalLink } from "lucide-react";

export function ButtonNode({ id, data, ...props }: NodeProps) {
  const { updateNodeData } = useReactFlow();

  const handleLinkChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    updateNodeData(id, { url: e.target.value });
  };

  const url = data.url as string || "";

  return (
    <BaseNodeWrapper id={id} data={data} {...props} className="min-w-[160px] bg-emerald-600 hover:bg-emerald-500 rounded-2xl border-emerald-700 shadow-lg shadow-emerald-500/20 transition-all hover:scale-105 active:scale-95 overflow-hidden group/btn">
      <div className="flex flex-col items-center justify-center p-3 gap-2">
        <div className="flex items-center gap-2 text-sm font-black text-white uppercase tracking-wider">
           {data.label as string || 'Click Me'}
           <ExternalLink className="w-3 h-3 opacity-50 group-hover/btn:opacity-100 transition-opacity" />
        </div>
        
        {props.selected && (
             <input 
             type="text" 
             placeholder="Paste URL here..."
             value={url}
             onChange={handleLinkChange}
             onClick={(e) => e.stopPropagation()} // Prevent node drag when clicking input
             className="w-full px-2 py-1 text-[10px] bg-white/20 border border-white/30 rounded-lg text-white placeholder:text-white/60 focus:outline-none focus:ring-1 focus:ring-white/50 transition-all"
           />
        )}
      </div>
    </BaseNodeWrapper>
  );
}