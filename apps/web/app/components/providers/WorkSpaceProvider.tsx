"use client"

import { createContext } from "react";
import { ReactFlowProvider } from '@xyflow/react';
import { ReactNode, useState, useContext } from 'react';
import { Node, Edge, OnNodesChange, OnEdgesChange, useNodesState, useEdgesState } from '@xyflow/react';

interface WorkSpaceContextType {
    selectedNodeId: string | null;
    setSelectedNodeId: (id: string | null) => void;
    nodes: Node[];
    setNodes: (nodes: Node[] | ((nds: Node[]) => Node[])) => void;
    onNodesChange: OnNodesChange;
    edges: Edge[];
    setEdges: (edges: Edge[] | ((eds: Edge[]) => Edge[])) => void;
    onEdgesChange: OnEdgesChange;
    saveRoadmap: (roadmapId: string) => Promise<boolean>;
    isSaving: boolean;
}

type Props = {
    children: ReactNode;
}

const workSpaceContext = createContext<WorkSpaceContextType | undefined>(undefined);

export function WorkSpaceProvider({ children }: Props) {
    const [selectedNodeId, setSelectedNodeId] = useState<string | null>(null);
    const [isSaving, setIsSaving] = useState(false);
    const [nodes, setNodes, onNodesChange] = useNodesState<Node>([]);
    const [edges, setEdges, onEdgesChange] = useEdgesState<Edge>([]);

    const saveRoadmap = async (roadmapId: string) => {
        if (!roadmapId) return false;
        
        setIsSaving(true);
        try {
            const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/roadmaps/${roadmapId}/state`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ nodes, edges }),
            });
            return response.ok;
        } catch (err) {
            console.error("Save failed:", err);
            return false;
        } finally {
            setIsSaving(false);
        }
    };

    return (
        <ReactFlowProvider>
            <workSpaceContext.Provider value={{
                selectedNodeId,
                setSelectedNodeId,
                nodes,
                setNodes,
                onNodesChange,
                edges,
                setEdges,
                onEdgesChange,
                saveRoadmap,
                isSaving
            }} >
                {children}
            </workSpaceContext.Provider>
        </ReactFlowProvider>
    );
}

export function useWorkspace() {
    const context = useContext(workSpaceContext);
    if (!context) {
        throw new Error("useWorkspace must be used inside WorkspaceProvider");
    }

    return context;
}