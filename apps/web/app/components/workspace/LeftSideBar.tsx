import { LucideIcon, Type, SquareDot, Circle, FileText, Tag, Paperclip, Image, PenTool, CheckSquare, List, Save, Loader2, CheckCircle2 } from "lucide-react";
import React, { useState } from 'react';
import { useWorkspace } from "../providers/WorkSpaceProvider";
import { useParams } from "next/navigation";

function DragableNodeItem({ type, label, icon: Icon }: { type: string; label: string; icon: LucideIcon }) {
    
    const onDragStart = (event: React.DragEvent<HTMLDivElement>, nodeType: string) => {
        event.dataTransfer.setData('application/reactflow', nodeType);
        event.dataTransfer.effectAllowed = 'move';
    }

    return (
        <div
            draggable
            onDragStart={(event) => onDragStart(event, type)}
            className="group flex items-center gap-4 p-3 mb-3 border border-zinc-200/50 dark:border-zinc-800/50 rounded-2xl bg-white/50 dark:bg-zinc-900/50 cursor-grab active:cursor-grabbing hover:bg-white dark:hover:bg-zinc-800 hover:border-emerald-500/30 hover:shadow-xl hover:shadow-black/5 transition-all duration-300"
        >
            <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-emerald-50 dark:bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 group-hover:scale-110 transition-transform duration-300">
                <Icon className="w-5 h-5" />
            </div>
            <span className="text-sm font-bold tracking-tight text-zinc-700 dark:text-zinc-300 group-hover:text-zinc-900 dark:group-hover:text-zinc-100 transition-colors uppercase">
                {label}
            </span>
        </div>
    );
}

export function LeftSidebar() {
    const { saveRoadmap, isSaving } = useWorkspace();
    const { id: roadmapId } = useParams();
    const [savedSuccessfully, setSavedSuccessfully] = useState(false);

    const handleSave = async () => {
        if (!roadmapId) return;
        const success = await saveRoadmap(roadmapId as string);
        if (success) {
            setSavedSuccessfully(true);
            setTimeout(() => setSavedSuccessfully(false), 3000);
        }
    };

    return (
        <div className="w-80 border-r border-zinc-200/50 dark:border-zinc-800/50 bg-slate-50/50 dark:bg-[#0a0f0d]/50 backdrop-blur-xl p-6 h-full flex flex-col transition-colors duration-300">
            <div className="flex-1 overflow-y-auto custom-scrollbar pr-2">
                <div className="mb-8">
                    <h2 className="text-[10px] font-black text-emerald-600 dark:text-emerald-400 mb-2 tracking-[0.2em] uppercase opacity-80">
                        Components
                    </h2>
                    <p className="text-xs text-zinc-500 dark:text-zinc-400 font-medium leading-relaxed">
                        Drag elements onto the canvas to build your roadmap.
                    </p>
                </div>

                <div className="space-y-1">
                    <DragableNodeItem type="title" label="Title" icon={Type} />
                    <DragableNodeItem type="topic" label="Topic" icon={SquareDot} />
                    <DragableNodeItem type="subTopic" label="Sub Topic" icon={Circle} />
                    <DragableNodeItem type="paragraph" label="Paragraph" icon={FileText} />
                    <DragableNodeItem type="label" label="Label" icon={Tag} />
                    <DragableNodeItem type="button" label="Button" icon={Paperclip} />
                    <DragableNodeItem type="image" label="Image" icon={Image} />
                    <DragableNodeItem type="legend" label="Legend" icon={PenTool} />
                    <DragableNodeItem type="todo" label="Todo" icon={CheckSquare} />
                    <DragableNodeItem type="checklist" label="Check List" icon={List} />
                </div>
            </div>

            {/* Save Button Section */}
            <div className="mt-6 pt-6 border-t border-zinc-200/50 dark:border-zinc-800/50">
                <button
                    onClick={handleSave}
                    disabled={isSaving}
                    className={`w-full flex items-center justify-center gap-3 px-6 py-4 rounded-2xl font-black text-sm uppercase tracking-widest transition-all duration-500 shadow-xl
                        ${savedSuccessfully 
                            ? 'bg-emerald-500 text-white shadow-emerald-500/20' 
                            : 'bg-zinc-900 border border-zinc-800 text-white hover:bg-zinc-800 hover:shadow-black/20 active:scale-95 transition-all'
                        }
                        disabled:opacity-50 disabled:cursor-not-allowed
                    `}
                >
                    {isSaving ? (
                        <>
                            <Loader2 className="w-5 h-5 animate-spin" />
                            Saving...
                        </>
                    ) : savedSuccessfully ? (
                        <>
                            <CheckCircle2 className="w-5 h-5" />
                            Roadmap Saved!
                        </>
                    ) : (
                        <>
                            <Save className="w-5 h-5" />
                            Save Roadmap
                        </>
                    )}
                </button>
                <p className="text-[10px] text-center text-zinc-500 dark:text-zinc-500 font-bold uppercase tracking-widest mt-3 opacity-60">
                    Auto-save is enabled
                </p>
            </div>
        </div>
    );
}