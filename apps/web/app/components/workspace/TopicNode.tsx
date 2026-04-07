"use client";

import { NodeProps } from "@xyflow/react";
import { BaseNodeWrapper } from "./BaseNodeWrapper";

export function TopicNode(props: NodeProps) {
  
  // 1. Intercept the data to provide the bold default colors
  // If the user hasn't picked a color yet, it defaults to this vibrant yellow.
  const topicData = {
    bgColor: '#fde047',   // Vibrant Yellow
    textColor: '#000000', // Pure Black
    fontSize: 'L',        // Slightly larger readable text
    ...props.data,        // The sidebar selections will still override these!
  };

  return (
    <BaseNodeWrapper 
      {...props} 
      data={topicData}
      className="border-black! !border-[2px] rounded-lg! px-6 py-3 min-w-45 shadow-sm"
    >
      {/* 3. Centered, nicely weighted text */}
      <div className="font-semibold text-center w-full h-full flex items-center justify-center tracking-wide">
        {props.data.label as string}
      </div>
    </BaseNodeWrapper>
  );
}