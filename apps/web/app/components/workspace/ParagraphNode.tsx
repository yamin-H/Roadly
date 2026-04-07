"use client";

import { NodeProps } from "@xyflow/react";
import { BaseNodeWrapper } from "./BaseNodeWrapper";
import { AlignLeft } from "lucide-react";

export function ParagraphNode(props: NodeProps) {
  return (
    <BaseNodeWrapper {...props} variant="naked" className="min-w-[250px] p-0 text-left">
        <div className="font-medium whitespace-pre-wrap leading-relaxed flex-1">
          {props.data.label as string}
        </div>
    </BaseNodeWrapper>
  );
}