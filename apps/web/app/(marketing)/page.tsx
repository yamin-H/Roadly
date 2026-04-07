"use client"

import { ArrowRight, LayoutGrid, Sparkles, FileText, CheckCircle2 } from "lucide-react";
import { InteractiveCard, Reveal } from "../components/animation/Reveal";
import { motion } from 'framer-motion';
import { RevealList, RevealItem } from "../components/animation/Reveal"
import { useRouter } from "next/navigation";

export default function Home() {

    const router = useRouter();
    

    return (
        <main className="min-h-screen bg-linear-to-b from-[#f0faf4] via-[#f5faf7] to-[#eef8f2] font-sans text-zinc-950 dark:from-[#0a120e] dark:via-[#0c1410] dark:to-[#0a120e] dark:text-zinc-50">
            <section className="relative mx-auto max-w-6xl px-4 pt-16 pb-14 sm:px-6 sm:pt-20 ">
                <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-12">
                    <div>
                        <Reveal>
                            <p className="inline-flex items-center gap-2 rounded-full border border-zinc-200 bg-white/50 px-3 py-1 text-xs font-medium text-zinc-700 shadow-sm dark:border-zinc-800 dark:bg-zinc-950/60 dark:text-zinc-300">
                                <Sparkles className="h-3 w-3 text-emerald-500" />
                                Interactive, node-based learning roadmaps
                            </p>
                        </Reveal>

                        <Reveal delay={0.05} >
                            <h1 className="mt-5 text-balance text-4xl font-bold leading-[1.05] tracking-tight sm:text-5xl">
                                <span className="bg-linear-to-r from-emerald-600 via-teal-600 to-green-600 bg-clip-text text-transparent">
                                    Map Your Knowledge. Master Your Journey.
                                </span>
                            </h1>
                        </Reveal>

                        <Reveal delay={0.03}>
                            <p className="mt-5 max-w-xl text-pretty text-lg leading-8 text-zinc-600 dark:text-zinc-300">
                                The ultimate interactive canvas to build, track, and share your
                                learning roadmaps. Drag, drop, and conquer your goals.
                            </p>
                        </Reveal>

                        <Reveal delay={0.15}>
                            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
                                <motion.a
                                    
                                    onClick={() => router.push('/onboarding')}
                                    className="inline-flex items-center cursor-pointer justify-center gap-2 rounded-full bg-emerald-600 px-6 py-3 text-sm font-semibold text-white shadow-sm shadow-emerald-600/20 transition focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-emerald-500/40"
                                    whileHover={{ scale: 1.04, boxShadow: "0 8px 30px -8px rgba(16,185,129,0.5)" }}
                                    whileTap={{ scale: 0.97 }}
                                    transition={{ type: "spring", stiffness: 400, damping: 15 }}
                                >
                                    Create Your Roadmap
                                    <ArrowRight className="h-4 w-4" />
                                </motion.a>
                                <motion.a
                                    href="#features"
                                    className="inline-flex items-center justify-center rounded-full border border-zinc-200 bg-white/60 px-6 py-3 text-sm font-semibold text-zinc-900 shadow-sm transition focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-emerald-500/40 dark:border-zinc-800 dark:bg-zinc-950/50 dark:text-white"
                                    whileHover={{ scale: 1.04 }}
                                    whileTap={{ scale: 0.97 }}
                                    transition={{ type: "spring", stiffness: 400, damping: 15 }}
                                >
                                    View Examples
                                </motion.a>
                            </div>
                        </Reveal>

                        <Reveal delay={0.2}>
                            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-zinc-600 dark:text-zinc-400">
                                <span className="inline-flex items-center gap-2">
                                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-600/70" />
                                    Infinite canvas
                                </span>
                                <span className="inline-flex items-center gap-2">
                                    <span className="h-1.5 w-1.5 rounded-full bg-teal-600/70" />
                                    Notes + resources
                                </span>
                                <span className="inline-flex items-center gap-2">
                                    <span className="h-1.5 w-1.5 rounded-full bg-green-600/70" />
                                    Progress tracking
                                </span>
                            </div>
                        </Reveal>
                    </div>

                    <Reveal delay={0.12}>
                        <motion.div
                            id="examples"
                            className="relative overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-[0_25px_70px_-25px_rgba(16,185,129,0.45)] dark:border-zinc-800 dark:bg-zinc-950"
                            whileHover={{ y: -6, rotateX: 4, rotateY: -4 }}
                            transition={{ type: "spring", stiffness: 140, damping: 16, mass: 0.6 }}
                        >
                            <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(16,185,129,0.22),transparent_40%),radial-gradient(circle_at_70%_70%,rgba(20,184,166,0.16),transparent_38%)]" />

                            <div className="relative p-5 sm:p-6">
                                <div className="flex items-center justify-between">
                                    <div className="flex items-center gap-2">
                                        <div className="h-2.5 w-2.5 rounded-full bg-zinc-300 dark:bg-zinc-700" />
                                        <div className="h-2.5 w-2.5 rounded-full bg-zinc-300 dark:bg-zinc-700" />
                                        <div className="h-2.5 w-2.5 rounded-full bg-zinc-300 dark:bg-zinc-700" />
                                    </div>
                                    <div className="hidden rounded-full border border-zinc-200 bg-white/70 px-3 py-1 text-xs font-medium text-zinc-700 dark:border-zinc-800 dark:bg-zinc-950/60 dark:text-zinc-300 sm:block">
                                        Roadmap canvas
                                    </div>
                                </div>

                                <div className="mt-5 rounded-xl border border-zinc-200/70 bg-linear-to-b from-white to-zinc-50 p-5 dark:border-zinc-800/70 dark:from-zinc-950 dark:to-zinc-950">
                                    <div className="relative aspect-16/10 overflow-hidden rounded-lg bg-[linear-gradient(to_right,rgba(24,24,27,0.06)_1px,transparent_1px),linear-gradient(to_bottom,rgba(24,24,27,0.06)_1px,transparent_1px)] bg-size-[28px_28px] dark:bg-[linear-gradient(to_right,rgba(255,255,255,0.08)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.08)_1px,transparent_1px)]">
                                        <motion.div
                                            className="absolute left-[10%] top-[18%] w-[34%] rounded-xl border border-zinc-200 bg-white/80 p-3 shadow-sm backdrop-blur dark:border-zinc-800 dark:bg-zinc-950/70"
                                            initial={{ opacity: 0, x: -10 }}
                                            animate={{ opacity: 1, x: 0 }}
                                            transition={{ delay: 0.4, duration: 0.5 }}
                                        >
                                            <div className="flex items-center justify-between gap-3">
                                                <div className="h-2.5 w-24 rounded bg-zinc-200 dark:bg-zinc-800" />
                                                <span className="inline-flex h-6 items-center rounded-full bg-emerald-600/10 px-2 text-xs font-semibold text-emerald-700 dark:text-emerald-300">
                                                    In progress
                                                </span>
                                            </div>
                                            <div className="mt-3 h-2 w-48 rounded bg-zinc-200/70 dark:bg-zinc-800/70" />
                                            <div className="mt-2 h-2 w-40 rounded bg-zinc-200/60 dark:bg-zinc-800/60" />
                                        </motion.div>

                                        <motion.div
                                            className="absolute left-[56%] top-[40%] w-[32%] rounded-xl border border-zinc-200 bg-white/80 p-3 shadow-sm backdrop-blur dark:border-zinc-800 dark:bg-zinc-950/70"
                                            initial={{ opacity: 0, x: 10 }}
                                            animate={{ opacity: 1, x: 0 }}
                                            transition={{ delay: 0.6, duration: 0.5 }}
                                        >
                                            <div className="flex items-center justify-between gap-3">
                                                <div className="h-2.5 w-20 rounded bg-zinc-200 dark:bg-zinc-800" />
                                                <span className="inline-flex h-6 items-center rounded-full bg-green-600/10 px-2 text-xs font-semibold text-green-700 dark:text-green-300">
                                                    Planned
                                                </span>
                                            </div>
                                            <div className="mt-3 h-2 w-40 rounded bg-zinc-200/70 dark:bg-zinc-800/70" />
                                            <div className="mt-2 h-2 w-28 rounded bg-zinc-200/60 dark:bg-zinc-800/60" />
                                        </motion.div>

                                        <motion.div
                                            className="absolute left-[24%] top-[64%] w-[30%] rounded-xl border border-zinc-200 bg-white/80 p-3 shadow-sm backdrop-blur dark:border-zinc-800 dark:bg-zinc-950/70"
                                            initial={{ opacity: 0, y: 10 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            transition={{ delay: 0.8, duration: 0.5 }}
                                        >
                                            <div className="flex items-center justify-between gap-3">
                                                <div className="h-2.5 w-16 rounded bg-zinc-200 dark:bg-zinc-800" />
                                                <span className="inline-flex h-6 items-center rounded-full bg-emerald-600/10 px-2 text-xs font-semibold text-emerald-700 dark:text-emerald-300">
                                                    Done
                                                </span>
                                            </div>
                                            <div className="mt-3 h-2 w-36 rounded bg-zinc-200/70 dark:bg-zinc-800/70" />
                                            <div className="mt-2 h-2 w-24 rounded bg-zinc-200/60 dark:bg-zinc-800/60" />
                                        </motion.div>

                                    
                                        <svg
                                            className="absolute inset-0 h-full w-full"
                                            viewBox="0 0 100 100"
                                            preserveAspectRatio="none"
                                            aria-hidden="true"
                                        >
                                            <motion.path
                                                d="M30,30 C44,30 44,52 56,52"
                                                fill="none"
                                                stroke="rgba(16,185,129,0.55)"
                                                strokeWidth="1.2"
                                                initial={{ pathLength: 0 }}
                                                animate={{ pathLength: 1 }}
                                                transition={{ delay: 0.6, duration: 0.8 }}
                                            />
                                            <motion.path
                                                d="M28,42 C28,56 36,66 44,72"
                                                fill="none"
                                                stroke="rgba(20,184,166,0.45)"
                                                strokeWidth="1.2"
                                                initial={{ pathLength: 0 }}
                                                animate={{ pathLength: 1 }}
                                                transition={{ delay: 0.9, duration: 0.8 }}
                                            />
                                        </svg>
                                    </div>

                                </div>
                            </div>
                             

                        </motion.div>
                    </Reveal>

                </div>
            </section>

            <section className="border-y border-zinc-200/70 bg-zinc-50/50 dark:border-zinc-800/70 dark:bg-zinc-950/40">
                <div className="mx-auto max-w-6xl sm:px-6">
                    <RevealList className="grid grid-cols-2 divide-x divide-zinc-200/70 dark:divide-zinc-800/70 md:grid-cols-4">
                        {
                            [
                                { value: "12k+", label: "Roadmaps created" },
                                { value: "4.9", label: "Average rating" },
                                { value: "50+", label: "Node templates" },
                                { value: "99.9%", label: "Uptime" },
                            ]
                                .map((stat) => (
                                    <RevealItem key={stat.label} className="px-4 py-8 text-center sm:py-10" >
                                        <p className="text-3xl font-bold tracking-tight bg-linear-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent">
                                            {stat.value}
                                        </p>

                                        <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
                                            {stat.label}
                                        </p>
                                    </RevealItem>
                                ))
                        
                        }
                    </RevealList>
                </div>
            </section>

            <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
                <Reveal>
                    <div className="text-center max-w-2xl mx-auto">
                        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-emerald-600 dark:text-emerald-400">
                            Core Feature
                        </p>
                        <h2 className="text-3xl font-bold mt-3 tracking-tight sm:text-3xl">
                            Everything you need to visualize your path.
                        </h2>
                    </div>
                </Reveal>

                <RevealList className="mt-12 grid gap-4 md:grid-cols-3">
                    <RevealItem className="h-full">
                        <InteractiveCard className="group cursor-pointer h-full rounded-2xl border border-zinc-200 bg-white/70 p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-950/50">
                            <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-linear-to-br from-emerald-500 to-emerald-600 text-white shadow-md shadow-emerald-600/25">
                                <LayoutGrid className="h-6 w-6" />
                            </span>
                            <h3 className="mt-4 text-base font-semibold">Drag &amp; Drop Canvas</h3>
                            <p className="mt-2 text-sm leading-7 text-zinc-600 dark:text-zinc-300">
                                Build intuitive, hierarchical trees with a fluid, infinite workspace.
                            </p>
                        </InteractiveCard>
                    </RevealItem>

                    <RevealItem className="h-full">
                        <InteractiveCard className="group h-full cursor-pointer rounded-2xl border border-zinc-200 bg-white/70 p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-950/50">
                            <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-linear-to-br from-teal-500 to-teal-600 text-white shadow-md shadow-teal-600/25">
                                <FileText className="h-6 w-6" />
                            </span>
                            <h3 className="mt-4 text-base font-semibold">Deep Contextual Notes</h3>
                            <p className="mt-2 text-sm leading-7 text-zinc-600 dark:text-zinc-300">
                                Click any node to open a rich-text panel for notes, markdown, and links.
                            </p>
                        </InteractiveCard>
                    </RevealItem>

                    <RevealItem className="h-full">
                        <InteractiveCard className="group h-full cursor-pointer rounded-2xl border border-zinc-200 bg-white/70 p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-950/50">
                            <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-linear-to-br from-green-500 to-green-600 text-white shadow-md shadow-green-600/25">
                                <CheckCircle2 className="h-6 w-6" />
                            </span>
                            <h3 className="mt-4 text-base font-semibold">Track Your Progress</h3>
                            <p className="mt-2 text-sm leading-7 text-zinc-600 dark:text-zinc-300">
                                Color-coded nodes update automatically as you master new skills.
                            </p>
                        </InteractiveCard>
                    </RevealItem>

                </RevealList>
            </section>

            <section className="mx-auto max-w-6xl px-4 pb-20 sm:px-6">
                <Reveal>
                    <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-emerald-600 via-teal-600 to-green-600 px-6 py-12 text-center text-white shadow-xl shadow-emerald-600/30 sm:py-16">
                        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,0.15),transparent_40%)]" />
                        <div className="relative">
                            <h2 className="text-balance text-2xl font-semibold tracking-tight sm:text-3xl">
                                Ready to map your next chapter?
                            </h2>
                            <p className="mx-auto mt-4 max-w-lg text-sm text-emerald-100">
                                Spin up your first roadmap in minutes. Start free, upgrade when PathMaker becomes your default learning canvas.
                            </p>
                            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
                                <motion.a
                                    href="#"
                                    className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-emerald-700 shadow-sm"
                                    whileHover={{ scale: 1.05 }}
                                    whileTap={{ scale: 0.97 }}
                                >
                                    Start free
                                    <ArrowRight className="h-4 w-4" />
                                </motion.a>
                                <motion.a
                                    href="#"
                                    className="inline-flex items-center justify-center rounded-full border border-white/30 bg-white/10 px-6 py-3 text-sm font-semibold text-white backdrop-blur-sm"
                                    whileHover={{ scale: 1.05, backgroundColor: "rgba(255,255,255,0.2)" }}
                                    whileTap={{ scale: 0.97 }}
                                >
                                    Talk to sales
                                </motion.a>
                            </div>
                        </div>
                    </div>
                </Reveal>
            </section>

        </main>
    );
}
