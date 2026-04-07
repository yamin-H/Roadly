"use client";

import { Handle, Position, NodeProps, useReactFlow, NodeResizeControl } from "@xyflow/react";
import { X } from "lucide-react";

interface BaseNodeWrapperProps extends NodeProps {
  children: React.ReactNode;
  className?: string;
  variant?: 'default' | 'naked';
}

export function BaseNodeWrapper({ 
  id, 
  data, 
  selected, 
  children, 
  className = "", 
  variant = 'default',
  ...props 
}: BaseNodeWrapperProps) {
  const { setNodes } = useReactFlow();

    const handleDelete = (event: React.MouseEvent) => {
        event.stopPropagation();
        setNodes((nodes) => nodes.filter((node) => node.id !== id));
    };

  // 1. Get raw CSS hex codes from sidebar (Fallback to white bg / dark text)
  const bgColor = (data?.bgColor as string) || (variant === 'naked' ? 'transparent' : "#ffffff");
  const textColor = (data?.textColor as string) || (variant === 'naked' ? 'inherit' : "#334155");
  
  // 2. Map font sizes to exact pixel values
  let fontSizeCSS = "14px"; // Default M
  if (data?.fontSize === 'S') fontSizeCSS = "12px";
  if (data?.fontSize === 'L') fontSizeCSS = "16px";
  if (data?.fontSize === 'XL') fontSizeCSS = "20px";
  if (data?.fontSize === 'XXL') fontSizeCSS = "24px";

    const isNaked = variant === 'naked';

    return (
        <div
            style={{
                backgroundColor: bgColor,
                color: textColor,
                fontSize: fontSizeCSS
            }}
            className={`relative group transition-[background-color,border-color,box-shadow,color,transform] duration-300 w-full h-full flex flex-col
        ${isNaked ? 'border-transparent' : 'rounded-2xl border-2'}
        ${selected ? (isNaked ? 'ring-2 ring-emerald-500/30' : 'border-emerald-500 shadow-xl shadow-emerald-500/20 ring-4 ring-emerald-500/10') : (isNaked ? '' : 'border-zinc-200 dark:border-zinc-800 shadow-sm')}
        ${className}
      `}
        >
            {/* 3. THE RESIZE CONTROL */}
            {/* Conditionally rendered only when the node is clicked! */}
            {selected && (
                <NodeResizeControl
                    minWidth={100}
                    minHeight={40}
                    className="bg-transparent border-none"
                >
                    {/* A professional little SVG icon for the bottom right corner */}
                    <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="14"
                        height="14"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="3"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="absolute right-1.5 bottom-1.5 text-emerald-500/50 hover:text-emerald-500 cursor-se-resize transition-colors"
                    >
                        <polyline points="21 15 21 21 15 21"></polyline>
                        <line x1="21" y1="21" x2="15" y2="15"></line>
                    </svg>
                </NodeResizeControl>
            )}

            {/* 4. The Delete Button */}
            {selected && (
                <button
                    onClick={handleDelete}
                    className="absolute -top-3 -right-3 bg-zinc-900 dark:bg-zinc-100 text-white dark:text-zinc-900 rounded-full p-1.5 hover:bg-red-500 dark:hover:bg-red-500 hover:text-white transition-all shadow-lg z-50 group/del"
                >
                    <X className="w-3 h-3 group-hover/del:scale-110 transition-transform" />
                </button>
            )}

            {/* 5. The inner content */}
            <div className="flex-1 w-full h-full">
                {children}
            </div>

            {/* 6. The Connecting Handles */}
            <Handle type="target" position={Position.Top} className="!w-3 !h-3 !border-2 !border-emerald-500 !bg-white dark:!bg-zinc-950 !opacity-0 group-hover:!opacity-100 transition-opacity !-top-1.5" />
            <Handle type="source" position={Position.Bottom} className="!w-3 !h-3 !border-2 !border-emerald-500 !bg-white dark:!bg-zinc-950 !opacity-0 group-hover:!opacity-100 transition-opacity !-bottom-1.5" />
        </div>
    );
}