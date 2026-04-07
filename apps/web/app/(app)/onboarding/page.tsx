"use client";

import { motion } from "framer-motion";
import { Map, AlignLeft, ArrowRight, Sparkles, AlertCircle } from "lucide-react";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "../../../lib/supabase/client";

export default function OnboardingPage() {
    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const router = useRouter();
    const supabase = createClient();

    async function handleSubmit(e: React.FormEvent) {
        e.preventDefault();
        setError(null);

        if (!title.trim()) {
            setError("Please enter a roadmap title.");
            return;
        }

        setLoading(true);

        const { data: { user } } = await supabase.auth.getUser();
        if (!user) {
            router.push("/login");
            return;
        }

        const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/roadmaps`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                userId: user.id,
                email: user.email,
                name: user.user_metadata?.full_name || user.email?.split("@")[0],
                title: title.trim(),
                description: description.trim() || null,
            }),
        });

        const data = await response.json();

        if (!response.ok) {
            setError(data.error || "Failed to create roadmap");
            setLoading(false);
            return;
        }

        router.push(`/roadmap/${data.id}`);
    }

    return (
        <main className="min-h-screen flex items-center justify-center bg-linear-to-b from-[#f0faf4] via-[#f5faf7] to-[#eef8f2] dark:from-[#0a120e] dark:via-[#0c1410] dark:to-[#0a120e] font-sans text-zinc-950 dark:text-zinc-50 p-4">
            <div className="w-full max-w-lg relative z-10">
                {/* Header */}
                <motion.div
                    className="mb-10 text-center"
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                >
                    <p className="inline-flex items-center gap-2 rounded-full border border-zinc-200 bg-white/50 px-3 py-1 text-xs font-medium text-zinc-700 shadow-sm dark:border-zinc-800 dark:bg-zinc-950/60 dark:text-zinc-300 backdrop-blur-sm">
                        <Sparkles className="h-3 w-3 text-emerald-500" />
                        You're almost ready!
                    </p>
                    <h1 className="mt-5 text-3xl font-bold tracking-tight leading-tight sm:text-4xl">
                        Name your first{" "}
                        <span className="bg-linear-to-r from-emerald-600 via-teal-600 to-green-600 bg-clip-text text-transparent">
                            Roadmap
                        </span>
                    </h1>
                    <p className="mt-3 text-sm text-zinc-600 dark:text-zinc-400 max-w-sm mx-auto">
                        Give your learning journey a title. You can always update it later from the playground.
                    </p>
                </motion.div>

                {/* Form card */}
                <motion.div
                    className="relative overflow-hidden rounded-2xl border border-zinc-200 bg-white/70 p-6 shadow-xl backdrop-blur-xl dark:border-zinc-800/70 dark:bg-zinc-950/50 sm:p-8"
                    initial={{ opacity: 0, y: 24 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.1, ease: "easeOut" }}
                >
                    {/* Ambient glows */}
                    <div className="absolute -left-20 -top-20 h-48 w-48 rounded-full bg-emerald-500/10 blur-3xl pointer-events-none" />
                    <div className="absolute -bottom-20 -right-20 h-48 w-48 rounded-full bg-teal-500/10 blur-3xl pointer-events-none" />

                    <form className="relative space-y-6" onSubmit={handleSubmit}>
                        {error && (
                            <motion.div
                                initial={{ opacity: 0, y: -8 }}
                                animate={{ opacity: 1, y: 0 }}
                                className="flex items-center gap-2 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700 dark:border-red-900/50 dark:bg-red-950/30 dark:text-red-400"
                            >
                                <AlertCircle className="h-4 w-4 shrink-0" />
                                {error}
                            </motion.div>
                        )}

                        {/* Roadmap Title */}
                        <div>
                            <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-1.5" htmlFor="title">
                                Roadmap Title <span className="text-red-500">*</span>
                            </label>
                            <div className="relative">
                                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                    <Map className="h-5 w-5 text-zinc-400 dark:text-zinc-500" />
                                </div>
                                <input
                                    type="text"
                                    id="title"
                                    value={title}
                                    onChange={(e) => setTitle(e.target.value)}
                                    maxLength={100}
                                    className="block w-full rounded-xl border border-zinc-200 bg-white/50 py-2.5 pl-10 pr-3 text-sm text-zinc-900 focus:border-emerald-500 focus:outline-none focus:ring-1 focus:ring-emerald-500 dark:border-zinc-800 dark:bg-zinc-900/50 dark:text-white dark:focus:border-emerald-500 dark:focus:ring-emerald-500 transition-colors placeholder-zinc-400 dark:placeholder-zinc-600"
                                    placeholder="e.g. Become a Full-Stack Developer"
                                    disabled={loading}
                                />
                            </div>
                            <p className="mt-1.5 text-xs text-zinc-400 dark:text-zinc-600 text-right">{title.length}/100</p>
                        </div>

                        {/* Roadmap Description */}
                        <div>
                            <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-1.5" htmlFor="description">
                                Description{" "}
                                <span className="text-zinc-400 dark:text-zinc-600 font-normal">(optional)</span>
                            </label>
                            <div className="relative">
                                <div className="absolute top-3 left-0 pl-3 pointer-events-none">
                                    <AlignLeft className="h-5 w-5 text-zinc-400 dark:text-zinc-500" />
                                </div>
                                <textarea
                                    id="description"
                                    value={description}
                                    onChange={(e) => setDescription(e.target.value)}
                                    rows={4}
                                    maxLength={500}
                                    className="block w-full rounded-xl border border-zinc-200 bg-white/50 py-2.5 pl-10 pr-3 text-sm text-zinc-900 focus:border-emerald-500 focus:outline-none focus:ring-1 focus:ring-emerald-500 dark:border-zinc-800 dark:bg-zinc-900/50 dark:text-white dark:focus:border-emerald-500 dark:focus:ring-emerald-500 transition-colors placeholder-zinc-400 dark:placeholder-zinc-600 resize-none"
                                    placeholder="What is this roadmap about? What skills or goals are you targeting?"
                                    disabled={loading}
                                />
                            </div>
                            <p className="mt-1.5 text-xs text-zinc-400 dark:text-zinc-600 text-right">{description.length}/500</p>
                        </div>

                        {/* Submit */}
                        <div className="pt-1">
                            <motion.button
                                type="submit"
                                disabled={loading || !title.trim()}
                                className="flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-600 py-3 text-sm font-semibold text-white shadow-sm shadow-emerald-600/20 transition-all hover:bg-emerald-500 disabled:opacity-60 disabled:cursor-not-allowed focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 focus-visible:ring-offset-2"
                                whileHover={{ scale: (loading || !title.trim()) ? 1 : 1.02, boxShadow: "0 8px 20px -8px rgba(16,185,129,0.5)" }}
                                whileTap={{ scale: (loading || !title.trim()) ? 1 : 0.98 }}
                            >
                                {loading ? (
                                    <span className="flex items-center gap-2">
                                        <svg className="h-4 w-4 animate-spin" viewBox="0 0 24 24" fill="none">
                                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z" />
                                        </svg>
                                        Creating your roadmap…
                                    </span>
                                ) : (
                                    <>
                                        Open in Playground
                                        <ArrowRight className="h-4 w-4" />
                                    </>
                                )}
                            </motion.button>
                        </div>
                    </form>
                </motion.div>

                {/* Step indicator */}
                <motion.div
                    className="mt-6 flex items-center justify-center gap-2"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.3 }}
                >
                    <div className="h-2 w-8 rounded-full bg-emerald-600" />
                    <div className="h-2 w-2 rounded-full bg-zinc-300 dark:bg-zinc-700" />
                </motion.div>
            </div>
        </main>
    );
}
