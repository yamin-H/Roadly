"use client";

import React, { useCallback } from "react";
import {
    ReactFlow,
    useNodesState,
    useEdgesState,
    useReactFlow,
    Background,
    BackgroundVariant,
    Controls,
    Node,
    Edge,
    addEdge,
    Connection
} from "@xyflow/react";
import "@xyflow/react/dist/style.css";
import { useParams } from "next/navigation";
import { useEffect, useState } from "react";
import { CustomNode } from "./CustomNode";
import { useWorkspace } from "../providers/WorkSpaceProvider";
import { TopicNode } from "./TopicNode";
import { TitleNode } from "./TitleNode";
import { ParagraphNode } from "./ParagraphNode";
import { TodoNode } from "./TodoNode";
import { SubTopicNode } from "./SubTopicNode";
import { LabelNode } from "./LabelNode";
import { ButtonNode } from "./ButtonNode";
import { ImageNode } from "./ImageNode";
import { LegendNode } from "./LegendNode";
import { ChecklistNode } from "./CheckListNode";

const nodeType = {
    topic: TopicNode,
    title: TitleNode,
    paragraph: ParagraphNode,
    todo: TodoNode,
    subTopic: SubTopicNode,
    label: LabelNode,
    button: ButtonNode,
    image: ImageNode,
    legend: LegendNode,
    checklist: ChecklistNode,
};

let id = 0;
const getId = () => `dndnode_${id++}`;

export function CanvasArea() {

    const { 
        nodes, 
        setNodes, 
        onNodesChange, 
        edges, 
        setEdges, 
        onEdgesChange,
        setSelectedNodeId,
        saveRoadmap
    } = useWorkspace();
    const { id: roadmapId } = useParams();
    const { screenToFlowPosition } = useReactFlow();
    const [lastSaved, setLastSaved] = useState<string | null>(null);

    // Initial Fetch (if needed - WorkSpaceProvider might already handle this, but let's ensure it)
    useEffect(() => {
        if (!roadmapId) return;

        const fetchInitialState = async () => {
            try {
                const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/roadmaps/${roadmapId}`);
                if (res.ok) {
                    const data = await res.json();
                    if (data.nodes && data.nodes.length > 0) {
                        setNodes(data.nodes.map((n: any) => ({
                            id: n.id,
                            type: n.type,
                            position: { x: n.posX, y: n.posY },
                            data: n.data || {},
                            measured: { width: n.width, height: n.height }
                        })));
                    }
                    if (data.edges && data.edges.length > 0) {
                        setEdges(data.edges.map((e: any) => ({
                            id: e.id,
                            source: e.source,
                            target: e.target,
                            data: e.data || {},
                            animated: true,
                            style: e.style || { stroke: '#3b82f6', strokeWidth: 2 }
                        })));
                    }
                }
            } catch (err) {
                console.error("Failed to fetch initial state:", err);
            }
        };

        fetchInitialState();
    }, [roadmapId, setNodes, setEdges]);

    // Auto-Save Effect
    useEffect(() => {
        if (!roadmapId || nodes.length === 0) return;

        const performSave = async () => {
             const success = await saveRoadmap(roadmapId as string);
             if (success) {
                setLastSaved(new Date().toLocaleTimeString());
             }
        };

        const timeout = setTimeout(performSave, 2000); // 2 second debounce
        return () => clearTimeout(timeout);
    }, [nodes, edges, roadmapId, saveRoadmap]);

    const onDragOver = useCallback((event: React.DragEvent) => {
        event.preventDefault();
        event.dataTransfer.dropEffect = 'move';
    }, []);

    const onDrop = useCallback((event: React.DragEvent) => {
        event.preventDefault();

        const type = event.dataTransfer.getData("application/reactflow");
        if (typeof type === "undefined" || !type) {
            return;
        }

        const position = screenToFlowPosition({
            x: event.clientX,
            y: event.clientY
        });

        const newNode: Node = {
            id: getId(),
            type: type,
            position,
            data: {
                label: `${type} Node`
            },
            // Set default dimensions for better resizing initial experience
            style: {
                width: type === 'image' ? 256 : type === 'checklist' ? 280 : type === 'legend' ? 200 : undefined,
                height: type === 'image' ? 192 : undefined
            }
        }
        setNodes((nds: Node[]) => nds.concat(newNode));
    }, [screenToFlowPosition, setNodes]);

    const onConnect = useCallback(
        (params: Connection | Edge) => {
            const sourceNode = nodes.find(n => n.id === params.source);
            const targetNode = nodes.find(n => n.id === params.target);
            
            // Apply dashed style if connecting to or from a subTopic
            const isSubTopicConnection = sourceNode?.type === 'subTopic' || targetNode?.type === 'subTopic';

            const styledEdge = { 
                ...params, 
                animated: true, 
                style: { 
                    stroke: '#3b82f6', 
                    strokeWidth: 2,
                    strokeDasharray: isSubTopicConnection ? '5,5' : '0'
                } 
            };
            setEdges((eds: Edge[]) => addEdge(styledEdge, eds));
        },
        [setEdges, nodes]
    );

    return (
        <div className="flex-1 relative h-full">
            <ReactFlow
                nodes={nodes}
                edges={edges}
                onNodesChange={onNodesChange}
                onEdgesChange={onEdgesChange}
                onDragOver={onDragOver}
                onConnect={onConnect}
                onDrop={onDrop}
                nodeTypes={nodeType}
                onSelectionChange={(params) => {
                    const selectedNode = params.nodes[0];
                    setSelectedNodeId(selectedNode ? selectedNode.id : null);
                }}
            >
        
                <Background 
                    variant={BackgroundVariant.Dots} 
                    gap={20} 
                    size={1} 
                    color="#10b981" 
                    className="opacity-[0.05] dark:opacity-[0.1]" 
                />
                <Controls showInteractive={false} className="dark:bg-zinc-900 border-zinc-200 dark:border-zinc-800" />
                
                {/* Save Status Indicator */}
                {lastSaved && (
                    <div className="absolute bottom-4 right-16 px-3 py-1.5 bg-white/50 dark:bg-zinc-950/50 backdrop-blur-md border border-zinc-200/50 dark:border-zinc-800/50 rounded-full text-[10px] font-bold text-zinc-400 uppercase tracking-widest z-10 pointer-events-none">
                        Last synced: {lastSaved}
                    </div>
                )}
            </ReactFlow>
        </div>
    );
}