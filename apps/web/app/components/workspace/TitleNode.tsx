"use client";

import { NodeProps } from "@xyflow/react";
import { BaseNodeWrapper } from "./BaseNodeWrapper";

export function TitleNode(props: NodeProps) {
  
  // We intercept the data so that Titles default to XXL text if the user hasn't chosen a size yet
  const titleData = {
    ...props.data,
    fontSize: props.data.fontSize || 'XXL',
  };

  return (
    <BaseNodeWrapper 
      {...props} 
      data={titleData}
      // We keep the heavy font weight and center alignment specific to titles
      className="min-w-[200px] font-extrabold flex items-center justify-center text-center break-words p-4"
    >
      {/* w-full and h-full ensure the text stays perfectly centered even if you stretch the Height and Width! */}
      <div className="w-full h-full flex items-center justify-center leading-tight">
        {props.data.label as string}
      </div>
    </BaseNodeWrapper>
  );
}