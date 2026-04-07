"use client";
import { NodeProps, useReactFlow } from "@xyflow/react";
import { BaseNodeWrapper } from "./BaseNodeWrapper";

export function TodoNode({ id, data, ...props }: NodeProps) {
    const { updateNodeData } = useReactFlow();

    const handleToggle = () => {
        updateNodeData(id, { checked: !data.checked });
    };

    return (
        <BaseNodeWrapper id={id} data={data} {...props} className="min-w-[200px] p-3">
            <div className="flex items-center gap-3">
                <input 
                    type="checkbox" 
                    checked={!!data.checked} 
                    onChange={handleToggle}
                    className="w-5 h-5 rounded border-zinc-300 dark:border-zinc-700 text-emerald-600 focus:ring-emerald-500 cursor-pointer"
                />
                <div className={`text-sm font-semibold transition-all duration-300 ${data.checked ? 'text-zinc-400 line-through' : 'text-zinc-700 dark:text-zinc-200'}`}>
                    {data.label as string || 'Todo Item'}
                </div>
            </div>
        </BaseNodeWrapper>
    );
}