"use client";

import { Handle, Position, NodeProps, useReactFlow } from "@xyflow/react";
import { X } from "lucide-react";
import React from "react";


export function CustomNode({ id, data, selected }: NodeProps) {
    const { setNodes } = useReactFlow();

    const handleDelete = ((event: React.MouseEvent) => {
        event.preventDefault();
        setNodes((nodes) => nodes.filter((node) => node.id !== id));
    });

    return (
        <div
            className={`relative px-4 py-3 shadow-sm rounded-md bg-white border-2 border-black transition-colors min-w-37.5
        ${selected ? 'border-blue-600 shadow-md' : 'border-gray-500'}
      `}
        >
            {selected && (
                <button
                    onClick={handleDelete}
                    className="absolute -top-3 -right-3 cursor-pointer bg-slate-800 text-white rounded-full p-1 hover:bg-red-500 transition-colors shadow-sm"
                >
                    <X className="w-3 h-3" />
                </button>
            )}

            <div className="font-medium text-slate-800 text-sm text-center">
                {data.label as string}
            </div>

            <Handle type="target" position={Position.Top} className="w-2 h-2 border-2 border-white bg-slate-400" />
            <Handle type="source" position={Position.Bottom} className="w-2 h-2 border-2 border-white bg-slate-400" />
        </div>
    );
}