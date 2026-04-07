"use client";

import { useEffect, useState } from "react";
import { createClient } from "../../../lib/supabase/client";
import { motion } from "framer-motion";
import { Plus, Map, Calendar, ArrowRight, Loader2, Search, Trash2 } from "lucide-react";
import Link from "next/link";
import Header from "../../components/layout/Header";

interface Roadmap {
    id: string;
    title: string;
    description: string | null;
    createdAt: string;
}

export default function DashboardPage() {
    const [roadmaps, setRoadmaps] = useState<Roadmap[] | null>(null);
    const [loading, setLoading] = useState(true);
    const [searchQuery, setSearchQuery] = useState("");
    const supabase = createClient();

    useEffect(() => {
        async function fetchRoadmaps() {
            const { data: { user } } = await supabase.auth.getUser();
            if (!user) return;

            try {
                const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/roadmaps?userId=${user.id}`);
                const data = await response.json();
                if (response.ok) {
                    setRoadmaps(data);
                }
            } catch (err) {
                console.error("Failed to fetch roadmaps:", err);
            }
            setLoading(false);
        }

        fetchRoadmaps();
    }, []);

    const filteredRoadmaps = roadmaps?.filter(r => 
        r.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
        r.description?.toLowerCase().includes(searchQuery.toLowerCase())
    );

    async function handleDelete(id: string, e: React.MouseEvent) {
        e.preventDefault();
        e.stopPropagation();
        
        if (!confirm("Are you sure you want to delete this roadmap?")) return;

        try {
            const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/roadmaps/${id}`, {
                method: "DELETE",
            });

            if (response.ok) {
                setRoadmaps(prev => prev ? prev.filter(r => r.id !== id) : null);
            }
        } catch (err) {
            console.error("Failed to delete roadmap:", err);
        }
    }

    return (
        <div className="min-h-screen bg-slate-50 dark:bg-[#0a0f0d] transition-colors duration-300">
            <Header />
            
            <main className="max-w-7xl mx-auto px-6 py-12">
                {/* Header Section */}
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12">
                    <div>
                        <h1 className="text-4xl font-black tracking-tight text-zinc-900 dark:text-white mb-2">
                            My <span className="text-emerald-600 dark:text-emerald-400">Roadmaps</span>
                        </h1>
                        <p className="text-zinc-500 dark:text-zinc-400 font-medium">
                            Manage and track your learning journeys.
                        </p>
                    </div>

                    <div className="flex items-center gap-4">
                        <div className="relative group">
                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-400 group-focus-within:text-emerald-500 transition-colors" />
                            <input 
                                type="text"
                                placeholder="Search roadmaps..."
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                className="pl-10 pr-4 py-2.5 bg-white/50 dark:bg-zinc-900/50 border border-zinc-200/50 dark:border-zinc-800/50 rounded-2xl focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500/50 transition-all w-64 text-sm font-medium"
                            />
                        </div>
                        
                        <Link 
                            href="/onboarding"
                            className="flex items-center gap-2 bg-emerald-600 text-white px-6 py-2.5 rounded-2xl font-bold text-sm hover:bg-emerald-500 hover:shadow-xl hover:shadow-emerald-500/20 active:scale-95 transition-all"
                        >
                            <Plus size={18} />
                            Create New
                        </Link>
                    </div>
                </div>

                {/* Content Section */}
                {loading ? (
                    <div className="flex flex-col items-center justify-center py-32 gap-4">
                        <Loader2 className="w-10 h-10 text-emerald-500 animate-spin" />
                        <p className="text-zinc-500 font-bold text-sm uppercase tracking-widest">Loading your journeys...</p>
                    </div>
                ) : filteredRoadmaps && filteredRoadmaps.length > 0 ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {filteredRoadmaps.map((roadmap) => (
                            <motion.div
                                key={roadmap.id}
                                layout
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                className="group relative"
                            >
                                <Link href={`/roadmap/${roadmap.id}`}>
                                    <div className="h-full p-6 bg-white/70 dark:bg-zinc-950/70 backdrop-blur-xl border border-zinc-200/50 dark:border-zinc-800/50 rounded-3xl hover:border-emerald-500/30 hover:shadow-2xl hover:shadow-black/5 transition-all duration-500">
                                        <div className="flex items-start justify-between mb-4">
                                            <div className="p-3 rounded-2xl bg-emerald-50 dark:bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 group-hover:scale-110 transition-transform duration-500">
                                                <Map size={24} />
                                            </div>
                                            <button 
                                                onClick={(e) => handleDelete(roadmap.id, e)}
                                                className="p-2 rounded-xl text-zinc-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-500/10 transition-all opacity-0 group-hover:opacity-100"
                                            >
                                                <Trash2 size={16} />
                                            </button>
                                        </div>

                                        <h3 className="text-xl font-bold tracking-tight text-zinc-900 dark:text-white mb-2 line-clamp-1 group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors">
                                            {roadmap.title}
                                        </h3>
                                        
                                        <p className="text-sm text-zinc-500 dark:text-zinc-400 font-medium line-clamp-2 mb-6 min-h-[40px]">
                                            {roadmap.description || "No description provided."}
                                        </p>

                                        <div className="flex items-center justify-between pt-4 border-t border-zinc-100/50 dark:border-zinc-800/50">
                                            <div className="flex items-center gap-2 text-xs font-bold text-zinc-400 uppercase tracking-wider">
                                                <Calendar size={14} />
                                                {new Date(roadmap.createdAt).toLocaleDateString()}
                                            </div>
                                            <div className="flex items-center gap-1 text-emerald-600 dark:text-emerald-400 text-xs font-black uppercase tracking-widest opacity-0 group-hover:opacity-100 translate-x-2 group-hover:translate-x-0 transition-all duration-500">
                                                Playground
                                                <ArrowRight size={14} />
                                            </div>
                                        </div>
                                    </div>
                                </Link>
                            </motion.div>
                        ))}
                    </div>
                ) : (
                    <div className="flex flex-col items-center justify-center py-32 bg-white/30 dark:bg-zinc-950/30 rounded-[3rem] border-2 border-dashed border-zinc-200 dark:border-zinc-800">
                        <div className="bg-emerald-50 dark:bg-emerald-500/10 p-6 rounded-full text-emerald-600 mb-6">
                            <Map size={48} />
                        </div>
                        <h2 className="text-2xl font-bold text-zinc-900 dark:text-white mb-2">No roadmaps found</h2>
                        <p className="text-zinc-500 dark:text-zinc-400 mb-8 max-w-sm text-center font-medium">
                            {searchQuery ? "Try a different search term or create a new roadmap." : "Start your learning journey by creating your first personalized roadmap."}
                        </p>
                        <Link 
                            href="/onboarding"
                            className="bg-emerald-600 text-white px-8 py-3 rounded-2xl font-bold text-sm hover:bg-emerald-500 shadow-lg shadow-emerald-500/20 active:scale-95 transition-all"
                        >
                            Get Started
                        </Link>
                    </div>
                )}
            </main>
        </div>
    );
}
