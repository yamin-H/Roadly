"use client";

import { useState, useEffect, useCallback } from "react";
import { useReactFlow, useNodes } from "@xyflow/react";
import { useWorkspace } from "../providers/WorkSpaceProvider";
import dynamic from "next/dynamic";
import { 
  ArrowUpToLine, ArrowUp, ArrowDown, ArrowDownToLine, 
  MoveUp, MoveDown, MoveLeft, MoveRight, ChevronDown
} from "lucide-react";

const MDEditor = dynamic(() => import("@uiw/react-md-editor"), { 
  ssr: false,
  loading: () => <div className="p-4 text-sm text-slate-400 font-medium">Loading editor...</div>
});

const AVAILABLE_NODE_TYPES = [
  "topic", "title", "paragraph", "todo", "subTopic", 
  "label", "button", "image", "legend", "checklist"
];

export function RightSidebar() {
  const { selectedNodeId } = useWorkspace();
  const nodes = useNodes();
  const { updateNodeData, setNodes, setEdges } = useReactFlow();

  const [width, setWidth] = useState(320);
  const [isResizing, setIsResizing] = useState(false);
  const [activeTab, setActiveTab] = useState<"properties" | "content">("properties");
  const [localContent, setLocalContent] = useState("");

  const selectedNode = nodes.find((n) => n.id === selectedNodeId);

  // Auto-Save Content
  useEffect(() => {
    setLocalContent((selectedNode?.data?.content as string) || "");
  }, [selectedNodeId]);

  useEffect(() => {
    const timeout = setTimeout(() => {
      if (selectedNodeId && selectedNode?.data?.content !== localContent) {
        updateNodeData(selectedNodeId, { content: localContent });
      }
    }, 500);
    return () => clearTimeout(timeout);
  }, [localContent, selectedNodeId, updateNodeData]);

  // Resizing Logic
  const startResizing = useCallback(() => setIsResizing(true), []);
  const stopResizing = useCallback(() => setIsResizing(false), []);
  const resize = useCallback((mouseMoveEvent: MouseEvent) => {
    if (isResizing) {
      const newWidth = window.innerWidth - mouseMoveEvent.clientX;
      if (newWidth > 260 && newWidth < 800) setWidth(newWidth);
    }
  }, [isResizing]);

  useEffect(() => {
    window.addEventListener("mousemove", resize);
    window.addEventListener("mouseup", stopResizing);
    return () => {
      window.removeEventListener("mousemove", resize);
      window.removeEventListener("mouseup", stopResizing);
    };
  }, [resize, stopResizing]);

  // ==========================================
  // MASTER CONTROL HANDLERS
  // ==========================================
  const handleLabelChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (selectedNodeId) updateNodeData(selectedNodeId, { label: e.target.value });
  };

  const handleTypeChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    if (selectedNodeId) {
      setNodes((nds) => nds.map((n) => n.id === selectedNodeId ? { ...n, type: e.target.value } : n));
    }
  };

  const handleColorChange = (bgColor: string, textColor: string) => {
    if (selectedNodeId) updateNodeData(selectedNodeId, { bgColor, textColor });
  };

  const handleFontSizeChange = (size: string) => {
    if (selectedNodeId) updateNodeData(selectedNodeId, { fontSize: size });
  };

  const handlePositionChange = (axis: 'x' | 'y', value: string) => {
    if (!selectedNodeId) return;
    const num = parseInt(value, 10) || 0;
    setNodes((nds) => nds.map((n) => n.id === selectedNodeId ? { ...n, position: { ...n.position, [axis]: num } } : n));
  };

  const handleSizeChange = (dim: 'width' | 'height', value: string) => {
    if (!selectedNodeId) return;
    const num = parseInt(value, 10) || 0;
    // We update React Flow's native style object so it stretches the node
    setNodes((nds) => nds.map((n) => n.id === selectedNodeId ? { ...n, style: { ...n.style, [dim]: num } } : n));
  };

  const handleLayering = (action: 'front' | 'back' | 'up' | 'down') => {
    if (!selectedNodeId) return;
    setNodes((nds) => {
      const currentZ = nds.find(n => n.id === selectedNodeId)?.zIndex || 0;
      return nds.map((n) => {
        if (n.id !== selectedNodeId) return n;
        let newZ = currentZ;
        if (action === 'front') newZ = 1000;
        if (action === 'back') newZ = -1000;
        if (action === 'up') newZ = currentZ + 1;
        if (action === 'down') newZ = currentZ - 1;
        return { ...n, zIndex: newZ };
      });
    });
  };

  const handleAddDirectionalNode = (direction: 'up' | 'down' | 'left' | 'right') => {
    if (!selectedNode) return;
    const spacing = 150;
    let newX = selectedNode.position.x;
    let newY = selectedNode.position.y;

    if (direction === 'up') newY -= spacing;
    if (direction === 'down') newY += spacing;
    if (direction === 'left') newX -= spacing;
    if (direction === 'right') newX += spacing;

    const newNodeId = `dndnode_${Date.now()}`;
    const newNode = {
      id: newNodeId,
      type: selectedNode.type,
      position: { x: newX, y: newY },
      data: { ...selectedNode.data, label: `New ${selectedNode.type}` },
      style: selectedNode.style
    };

    const newEdge = {
      id: `e${selectedNode.id}-${newNodeId}`,
      source: selectedNode.id,
      target: newNodeId,
      animated: true,
      style: { stroke: '#3b82f6', strokeWidth: 2 }
    };

    setNodes((nds) => nds.concat(newNode));
    setEdges((eds) => eds.concat(newEdge));
  };

  // UI Helpers
  const SectionLabel = ({ children }: { children: React.ReactNode }) => (
    <label className="block text-[10px] font-black text-emerald-600/60 dark:text-emerald-400/60 uppercase tracking-[0.15em] mb-2">{children}</label>
  );
  const Divider = () => <div className="h-px bg-zinc-100 dark:bg-zinc-800/50 my-6 w-full" />;
  const IconButton = ({ children, onClick }: { children: React.ReactNode, onClick?: () => void }) => (
    <button onClick={onClick} className="w-10 h-10 flex items-center justify-center bg-zinc-100/50 dark:bg-zinc-900/50 hover:bg-emerald-50 dark:hover:bg-emerald-500/10 rounded-xl text-zinc-600 dark:text-zinc-400 hover:text-emerald-600 dark:hover:text-emerald-400 border border-zinc-200/50 dark:border-zinc-800/50 transition-all duration-300 shadow-sm shadow-black/5">{children}</button>
  );

  const colors = [
    { id: 'A', bg: '#1e293b', text: '#ffffff', tailwind: 'bg-slate-800 text-white' },
    { id: 'B', bg: '#fde047', text: '#1e293b', tailwind: 'bg-yellow-300 text-slate-800' },
    { id: 'C', bg: '#fef08a', text: '#1e293b', tailwind: 'bg-yellow-200 text-slate-800' },
    { id: 'D', bg: '#10b981', text: '#ffffff', tailwind: 'bg-emerald-500 text-white' },
    { id: 'E', bg: '#3b82f6', text: '#ffffff', tailwind: 'bg-blue-500 text-white' },
    { id: 'F', bg: '#e2e8f0', text: '#1e293b', tailwind: 'bg-slate-200 text-slate-800' },
    { id: 'G', bg: '#fbcfe8', text: '#1e293b', tailwind: 'bg-pink-200 text-slate-800' },
    { id: 'H', bg: '#ffffff', text: '#1e293b', tailwind: 'bg-white border border-slate-300 text-slate-800' },
  ];

  return (
    <div
      style={{ width: selectedNodeId ? `${width}px` : "0px" }}
      className={`h-full bg-white/70 dark:bg-zinc-950/70 backdrop-blur-xl flex-shrink-0 flex flex-col relative border-zinc-200/50 dark:border-zinc-800/50 shadow-2xl
        ${selectedNodeId ? "border-l opacity-100 translate-x-0" : "border-l-0 opacity-0 translate-x-full overflow-hidden"}
        ${!isResizing && "transition-all duration-500 ease-in-out"} 
      `}
    >
      {selectedNodeId && (
        <div
          className="absolute left-0 top-0 bottom-0 w-1.5 cursor-col-resize hover:bg-blue-500/50 active:bg-blue-500 z-10 transition-colors"
          onMouseDown={startResizing}
        />
      )}

      <div className="w-full flex flex-col h-full overflow-hidden">
        <div className="pt-6 px-4 pb-3 flex gap-2 whitespace-nowrap overflow-x-auto shrink-0 border-b border-zinc-100/50 dark:border-zinc-800/50">
          <button 
            onClick={() => setActiveTab("properties")} 
            className={`text-[11px] uppercase tracking-[0.1em] font-black px-5 py-2 rounded-xl transition-all duration-300 ${activeTab === "properties" ? "bg-emerald-600 text-white shadow-lg shadow-emerald-500/20" : "text-zinc-500 hover:text-emerald-600 dark:hover:text-emerald-400 hover:bg-emerald-50 dark:hover:bg-emerald-500/10"}`}
          >
            Properties
          </button>
          <button 
            onClick={() => setActiveTab("content")} 
            className={`text-[11px] uppercase tracking-[0.1em] font-black px-5 py-2 rounded-xl transition-all duration-300 ${activeTab === "content" ? "bg-emerald-600 text-white shadow-lg shadow-emerald-500/20" : "text-zinc-500 hover:text-emerald-600 dark:hover:text-emerald-400 hover:bg-emerald-50 dark:hover:bg-emerald-500/10"}`}
          >
            Content & Links
          </button>
        </div>
        
        <div className="p-5 flex flex-col overflow-y-auto h-full custom-scrollbar">
          {selectedNode && activeTab === "properties" && (
            <div className="flex flex-col">
              <div className="mb-6">
                <SectionLabel>Label</SectionLabel>
                <input type="text" value={(selectedNode.data?.label as string) || ""} onChange={handleLabelChange} className="w-full px-4 py-2.5 text-sm font-medium bg-zinc-50/50 dark:bg-zinc-900/50 border border-zinc-200/50 dark:border-zinc-800/50 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500/50 text-zinc-700 dark:text-zinc-200 transition-all" />
              </div>

              <div className="mb-6">
                <SectionLabel>Type</SectionLabel>
                <div className="relative">
                  <select value={selectedNode.type} onChange={handleTypeChange} className="w-full px-4 py-2.5 text-sm font-medium bg-zinc-50/50 dark:bg-zinc-900/50 border border-zinc-200/50 dark:border-zinc-800/50 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500/50 transition-all text-zinc-700 dark:text-zinc-200 appearance-none cursor-pointer capitalize">
                    {AVAILABLE_NODE_TYPES.map(type => <option key={type} value={type}>{type}</option>)}
                  </select>
                  <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-400 pointer-events-none" />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3 mb-6">
                <div className="group flex items-center gap-2 border border-zinc-200/50 dark:border-zinc-800/50 rounded-xl px-3 bg-zinc-50/50 dark:bg-zinc-900/50 focus-within:ring-2 focus-within:ring-emerald-500/20 focus-within:border-emerald-500/50 transition-all">
                  <span className="text-[10px] font-black text-emerald-600/40 dark:text-emerald-400/40 w-4">X</span>
                  <input type="number" value={Math.round(selectedNode.position.x)} onChange={(e) => handlePositionChange('x', e.target.value)} className="w-full bg-transparent py-2 text-xs font-bold focus:outline-none text-zinc-700 dark:text-zinc-200" />
                </div>
                <div className="group flex items-center gap-2 border border-zinc-200/50 dark:border-zinc-800/50 rounded-xl px-3 bg-zinc-50/50 dark:bg-zinc-900/50 focus-within:ring-2 focus-within:ring-emerald-500/20 focus-within:border-emerald-500/50 transition-all">
                  <span className="text-[10px] font-black text-emerald-600/40 dark:text-emerald-400/40 w-4">Y</span>
                  <input type="number" value={Math.round(selectedNode.position.y)} onChange={(e) => handlePositionChange('y', e.target.value)} className="w-full bg-transparent py-2 text-xs font-bold focus:outline-none text-zinc-700 dark:text-zinc-200" />
                </div>
                <div className="group flex items-center gap-2 border border-zinc-200/50 dark:border-zinc-800/50 rounded-xl px-3 bg-zinc-50/50 dark:bg-zinc-900/50 focus-within:ring-2 focus-within:ring-emerald-500/20 focus-within:border-emerald-500/50 transition-all">
                  <span className="text-[10px] font-black text-emerald-600/40 dark:text-emerald-400/40 w-4">W</span>
                  <input type="number" value={selectedNode.style?.width || Math.round(selectedNode.measured?.width || 0)} onChange={(e) => handleSizeChange('width', e.target.value)} className="w-full bg-transparent py-2 text-xs font-bold focus:outline-none text-zinc-700 dark:text-zinc-200" />
                </div>
                <div className="group flex items-center gap-2 border border-zinc-200/50 dark:border-zinc-800/50 rounded-xl px-3 bg-zinc-50/50 dark:bg-zinc-900/50 focus-within:ring-2 focus-within:ring-emerald-500/20 focus-within:border-emerald-500/50 transition-all">
                  <span className="text-[10px] font-black text-emerald-600/40 dark:text-emerald-400/40 w-4">H</span>
                  <input type="number" value={selectedNode.style?.height || Math.round(selectedNode.measured?.height || 0)} onChange={(e) => handleSizeChange('height', e.target.value)} className="w-full bg-transparent py-2 text-xs font-bold focus:outline-none text-zinc-700 dark:text-zinc-200" />
                </div>
              </div>

              <Divider />

              <div className="mb-0">
                <SectionLabel>Layering (Z-Index)</SectionLabel>
                <div className="flex gap-2">
                  <IconButton onClick={() => handleLayering('front')}><ArrowUpToLine className="w-4 h-4" /></IconButton>
                  <IconButton onClick={() => handleLayering('up')}><ArrowUp className="w-4 h-4" /></IconButton>
                  <IconButton onClick={() => handleLayering('down')}><ArrowDown className="w-4 h-4" /></IconButton>
                  <IconButton onClick={() => handleLayering('back')}><ArrowDownToLine className="w-4 h-4" /></IconButton>
                </div>
              </div>

              <Divider />

              <div className="mb-0">
                <SectionLabel>Font Size</SectionLabel>
                <div className="flex bg-zinc-100/50 dark:bg-zinc-900/50 p-1 rounded-xl border border-zinc-200/50 dark:border-zinc-800/50">
                  {['S', 'M', 'L', 'XL', 'XXL'].map(size => (
                    <button key={size} onClick={() => handleFontSizeChange(size)} className={`flex-1 h-8 flex items-center justify-center rounded-lg text-[10px] font-black transition-all duration-300 ${selectedNode.data?.fontSize === size ? 'bg-emerald-600 text-white shadow-lg shadow-emerald-500/20' : 'text-zinc-500 hover:text-emerald-600 dark:hover:text-emerald-400'}`}>{size}</button>
                  ))}
                </div>
              </div>

              <Divider />

              <div className="mb-0">
                <SectionLabel>Appearance</SectionLabel>
                <div className="flex gap-2.5 flex-wrap">
                  {colors.map(color => (
                    <button key={color.id} onClick={() => handleColorChange(color.bg, color.text)} className={`w-8 h-8 flex items-center justify-center rounded-xl ${color.tailwind} text-[10px] font-black shadow-sm hover:scale-110 active:scale-95 transition-all ${selectedNode.data?.bgColor === color.bg ? 'ring-2 ring-offset-2 ring-emerald-500 dark:ring-offset-zinc-950 scale-110 shadow-lg' : ''}`}>{color.id}</button>
                  ))}
                </div>
              </div>

              <Divider />

              <div className="mb-4">
                <SectionLabel>Add Topic (Auto-Connect)</SectionLabel>
                <div className="flex gap-2">
                  <IconButton onClick={() => handleAddDirectionalNode('up')}><MoveUp className="w-4 h-4" /></IconButton>
                  <IconButton onClick={() => handleAddDirectionalNode('down')}><MoveDown className="w-4 h-4" /></IconButton>
                  <IconButton onClick={() => handleAddDirectionalNode('left')}><MoveLeft className="w-4 h-4" /></IconButton>
                  <IconButton onClick={() => handleAddDirectionalNode('right')}><MoveRight className="w-4 h-4" /></IconButton>
                </div>
              </div>
            </div>
          )}

          {selectedNode && activeTab === "content" && (
            <div className="flex flex-col h-full">
              <div className="mb-6">
                <SectionLabel>Item Title</SectionLabel>
                <input 
                  type="text" 
                  placeholder="Enter Title" 
                  value={(selectedNode.data?.label as string) || ""} 
                  onChange={handleLabelChange} 
                  className="w-full px-4 py-2.5 text-sm font-medium bg-zinc-50/50 dark:bg-zinc-900/50 border border-zinc-200/50 dark:border-zinc-800/50 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500/50 text-zinc-700 dark:text-zinc-200 transition-all placeholder:text-zinc-400" 
                />
              </div>
              <div className="flex flex-col flex-1 min-h-[400px] mb-4">
                <SectionLabel>Content & Markdown</SectionLabel>
                <div data-color-mode="light" className="flex-1 w-full flex flex-col rounded-2xl overflow-hidden border border-zinc-200/50 dark:border-zinc-800/50 bg-white dark:bg-zinc-900 shadow-sm transition-all">
                  <MDEditor 
                    value={localContent} 
                    onChange={(val) => setLocalContent(val || "")} 
                    preview="edit" 
                    visibleDragbar={false} 
                    height="100%" 
                    style={{ border: 'none', background: 'transparent' }} 
                  />
                </div>
                <p className="mt-3 text-[10px] text-zinc-400 font-medium italic">
                  Markdown is supported for descriptions and links.
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}