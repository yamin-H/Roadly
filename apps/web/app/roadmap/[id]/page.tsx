"use client";

import { WorkSpaceProvider } from "../../components/providers/WorkSpaceProvider";
import { CanvasArea } from "../../components/workspace/CanvasArea";
import { LeftSidebar } from "../../components/workspace/LeftSideBar";
import { RightSidebar } from "../../components/workspace/RightSideBar";
import { X, File, Sun, Moon, Loader2, ChevronDown, Download } from "lucide-react";
import { useRouter, useParams } from "next/navigation";
import { useEffect, useState } from "react";
import { useTheme } from "../../components/providers/ThemeProvider";
import { useWorkspace } from "../../components/providers/WorkSpaceProvider";
import { exportToPng, exportToPdf } from "../../../lib/utils/export-utils";

interface Roadmap {
    id: string;
    title: string;
    description: string | null;
}

function WorkspaceContent({ 
    roadmap, 
    theme, 
    toggleTheme 
}: { 
    roadmap: Roadmap | null;
    theme: string;
    toggleTheme: () => void;
}) {
    const router = useRouter();
    const [exportMenuOpen, setExportMenuOpen] = useState(false);
    const { nodes } = useWorkspace();

    return (
        <div className="w-screen h-screen flex flex-col bg-slate-50 dark:bg-[#0a0f0d] text-zinc-900 dark:text-zinc-50 transition-colors duration-300">
            {/* Top bar */}
            <div className="sticky top-0 z-50 w-full flex justify-between items-center px-6 h-14 border-b border-zinc-200/50 dark:border-zinc-800/50 bg-white/70 dark:bg-zinc-950/70 backdrop-blur-xl transition-colors duration-300">
                {/* Left: close + roadmap info */}
                <div className="flex items-center gap-4 h-full">
                    <button
                        onClick={() => router.push("/")}
                        className="flex items-center justify-center h-9 w-9 rounded-xl hover:bg-zinc-100 dark:hover:bg-emerald-500/10 hover:text-emerald-600 dark:hover:text-emerald-400 transition-all cursor-pointer group"
                        aria-label="Close playground"
                    >
                        <X size={18} className="group-hover:scale-110 transition-transform" />
                    </button>

                    <div className="w-px h-6 bg-zinc-200 dark:bg-zinc-800" />

                    <div className="flex flex-col justify-center">
                        <span className="font-bold text-sm tracking-tight text-zinc-900 dark:text-white">
                            {roadmap?.title ?? "Untitled Roadmap"}
                        </span>
                        {roadmap?.description && (
                            <p className="text-[11px] font-medium text-emerald-600/70 dark:text-emerald-400/70 leading-tight truncate max-w-[280px]">
                                {roadmap.description}
                            </p>
                        )}
                    </div>
                </div>

                {/* Right: controls */}
                <div className="flex items-center gap-3">
                    {/* Dark mode toggle */}
                    <button
                        onClick={toggleTheme}
                        aria-label="Toggle dark mode"
                        className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-zinc-200/50 dark:border-zinc-800/50 bg-white/50 dark:bg-zinc-900/50 text-zinc-600 dark:text-zinc-400 hover:bg-white dark:hover:bg-zinc-800 hover:border-emerald-500/30 transition-all cursor-pointer shadow-sm shadow-black/5"
                    >
                        {theme === "dark" ? <Sun size={17} /> : <Moon size={17} />}
                    </button>

                    <div className="flex bg-zinc-100/50 dark:bg-zinc-900/50 p-1 rounded-xl border border-zinc-200/50 dark:border-zinc-800/50">
                        <button className="px-3 py-1.5 rounded-lg text-[11px] font-bold text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100 transition-colors">
                            Everyone can view
                        </button>
                        <button className="bg-white dark:bg-zinc-800 px-3 py-1.5 rounded-lg text-[11px] font-bold text-emerald-600 dark:text-emerald-400 shadow-sm shadow-black/5">
                            Live View
                        </button>
                    </div>

                    <div className="relative">
                        <button 
                            onClick={() => setExportMenuOpen(!exportMenuOpen)}
                            className="flex items-center gap-2 bg-emerald-600 text-white px-4 py-2 rounded-xl text-xs font-bold cursor-pointer hover:bg-emerald-500 hover:shadow-lg hover:shadow-emerald-500/20 active:scale-95 transition-all"
                        >
                            <Download size={14} />
                            Export
                            <ChevronDown size={14} className={`transition-transform duration-300 ${exportMenuOpen ? 'rotate-180' : ''}`} />
                        </button>

                        {exportMenuOpen && (
                            <div className="absolute right-0 mt-3 w-52 rounded-2xl border border-zinc-200/50 bg-white/95 p-1.5 shadow-2xl backdrop-blur-xl dark:border-zinc-800/50 dark:bg-zinc-950/95 z-[100] animate-in fade-in zoom-in-95 duration-200 origin-top-right">
                                <button
                                    onClick={async () => {
                                        setExportMenuOpen(false);
                                        await exportToPng(nodes);
                                    }}
                                    className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left text-xs font-bold text-zinc-600 hover:bg-emerald-50 content-none dark:text-zinc-300 dark:hover:bg-emerald-500/10 dark:hover:text-emerald-400 transition-all"
                                >
                                    <div className="p-1.5 rounded-lg bg-emerald-100 dark:bg-emerald-500/20 text-emerald-600 dark:text-emerald-400">
                                        <File size={14} />
                                    </div>
                                    Download PNG
                                </button>
                                <button
                                    onClick={async () => {
                                        setExportMenuOpen(false);
                                        await exportToPdf(nodes);
                                    }}
                                    className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left text-xs font-bold text-zinc-600 hover:bg-emerald-50 dark:text-zinc-300 dark:hover:bg-emerald-500/10 dark:hover:text-emerald-400 transition-all"
                                >
                                    <div className="p-1.5 rounded-lg bg-emerald-100 dark:bg-emerald-500/20 text-emerald-600 dark:text-emerald-400">
                                        <File size={14} />
                                    </div>
                                    Download PDF
                                </button>
                            </div>
                        )}
                    </div>
                </div>
            </div>

            {/* Workspace layout */}
            <div className="flex flex-1 overflow-hidden">
                <LeftSidebar />
                <CanvasArea />
                <RightSidebar />
            </div>
        </div>
    );
}

export default function WorkspacePage() {
    const router = useRouter();
    const params = useParams();
    const id = params?.id as string;
    const { theme, toggleTheme } = useTheme();

    const [roadmap, setRoadmap] = useState<Roadmap | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (!id) return;
        async function fetchRoadmap() {
            try {
                const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/roadmaps/${id}`);
                if (res.ok) {
                    const data = await res.json();
                    setRoadmap(data);
                    setLoading(false);
                } else {
                    console.error("Failed to fetch roadmap:", await res.text());
                    router.push("/onboarding");
                }
            } catch (err) {
                console.error("Error fetching roadmap:", err);
                router.push("/onboarding");
            }
        }
        fetchRoadmap();
    }, [id, router]);

    if (loading) {
        return (
            <div className="w-screen h-screen flex items-center justify-center bg-zinc-50 dark:bg-[#0a120e]">
                <div className="flex flex-col items-center gap-3 text-zinc-500 dark:text-zinc-400">
                    <Loader2 className="h-8 w-8 animate-spin text-emerald-600" />
                    <span className="text-sm">Loading your roadmap…</span>
                </div>
            </div>
        );
    }

    return (
        <WorkSpaceProvider>
            <WorkspaceContent roadmap={roadmap} theme={theme} toggleTheme={toggleTheme} />
        </WorkSpaceProvider>
    );
}
