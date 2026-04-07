"use client";

import { motion } from "framer-motion";
import { Mail, Lock, User, ArrowRight, Sparkles, AlertCircle } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { Reveal } from "../../components/animation/Reveal";
import { createClient } from "../../../lib/supabase/client";

export default function SignupPage() {
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const router = useRouter();
    const supabase = createClient();

    async function handleSignup(e: React.FormEvent) {
        e.preventDefault();
        setError(null);

        if (!name.trim() || !email.trim() || !password.trim()) {
            setError("Please fill in all fields.");
            return;
        }
        if (password.length < 6) {
            setError("Password must be at least 6 characters.");
            return;
        }

        setLoading(true);
        const { error: signUpError } = await supabase.auth.signUp({
            email,
            password,
            options: {
                data: { full_name: name },
            },
        });

        if (signUpError) {
            setError(signUpError.message);
            setLoading(false);
            return;
        }

        router.push("/onboarding");
    }

    return (
        <main className="min-h-screen flex items-center justify-center bg-linear-to-b from-[#f0faf4] via-[#f5faf7] to-[#eef8f2] dark:from-[#0a120e] dark:via-[#0c1410] dark:to-[#0a120e] font-sans text-zinc-950 dark:text-zinc-50 p-4">
            <div className="w-full max-w-md relative z-10 pt-12 pb-12">
                <Reveal delay={0.1}>
                    <div className="mb-8 text-center">
                        <p className="inline-flex items-center gap-2 rounded-full border border-zinc-200 bg-white/50 px-3 py-1 text-xs font-medium text-zinc-700 shadow-sm dark:border-zinc-800 dark:bg-zinc-950/60 dark:text-zinc-300 backdrop-blur-sm">
                            <Sparkles className="h-3 w-3 text-emerald-500" />
                            Join the Community
                        </p>
                        <h1 className="mt-5 text-3xl font-bold tracking-tight sm:text-4xl">
                            Create your{" "}
                            <span className="bg-linear-to-r from-emerald-600 via-teal-600 to-green-600 bg-clip-text text-transparent">
                                Account
                            </span>
                        </h1>
                        <p className="mt-3 text-sm text-zinc-600 dark:text-zinc-400">
                            Start mapping your knowledge today.
                        </p>
                    </div>
                </Reveal>

                <Reveal delay={0.2}>
                    <motion.div
                        className="relative overflow-hidden rounded-2xl border border-zinc-200 bg-white/70 p-6 shadow-xl backdrop-blur-xl dark:border-zinc-800/70 dark:bg-zinc-950/50 sm:p-8"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, ease: "easeOut" }}
                    >
                        <div className="absolute -left-20 -top-20 h-40 w-40 rounded-full bg-emerald-500/10 blur-3xl" />
                        <div className="absolute -bottom-20 -right-20 h-40 w-40 rounded-full bg-teal-500/10 blur-3xl" />

                        <form className="relative space-y-5" onSubmit={handleSignup}>
                            {/* Error banner */}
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

                            <div>
                                <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-1.5" htmlFor="name">
                                    Full Name
                                </label>
                                <div className="relative">
                                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                        <User className="h-5 w-5 text-zinc-400 dark:text-zinc-500" />
                                    </div>
                                    <input
                                        type="text"
                                        id="name"
                                        value={name}
                                        onChange={(e) => setName(e.target.value)}
                                        className="block w-full rounded-xl border border-zinc-200 bg-white/50 py-2.5 pl-10 pr-3 text-sm text-zinc-900 focus:border-emerald-500 focus:outline-none focus:ring-1 focus:ring-emerald-500 dark:border-zinc-800 dark:bg-zinc-900/50 dark:text-white dark:focus:border-emerald-500 dark:focus:ring-emerald-500 transition-colors backdrop-blur-sm placeholder-zinc-400 dark:placeholder-zinc-600"
                                        placeholder="John Doe"
                                        disabled={loading}
                                    />
                                </div>
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-1.5" htmlFor="email">
                                    Email Address
                                </label>
                                <div className="relative">
                                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                        <Mail className="h-5 w-5 text-zinc-400 dark:text-zinc-500" />
                                    </div>
                                    <input
                                        type="email"
                                        id="email"
                                        value={email}
                                        onChange={(e) => setEmail(e.target.value)}
                                        className="block w-full rounded-xl border border-zinc-200 bg-white/50 py-2.5 pl-10 pr-3 text-sm text-zinc-900 focus:border-emerald-500 focus:outline-none focus:ring-1 focus:ring-emerald-500 dark:border-zinc-800 dark:bg-zinc-900/50 dark:text-white dark:focus:border-emerald-500 dark:focus:ring-emerald-500 transition-colors backdrop-blur-sm placeholder-zinc-400 dark:placeholder-zinc-600"
                                        placeholder="you@example.com"
                                        disabled={loading}
                                    />
                                </div>
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-1.5" htmlFor="password">
                                    Password
                                </label>
                                <div className="relative">
                                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                        <Lock className="h-5 w-5 text-zinc-400 dark:text-zinc-500" />
                                    </div>
                                    <input
                                        type="password"
                                        id="password"
                                        value={password}
                                        onChange={(e) => setPassword(e.target.value)}
                                        className="block w-full rounded-xl border border-zinc-200 bg-white/50 py-2.5 pl-10 pr-3 text-sm text-zinc-900 focus:border-emerald-500 focus:outline-none focus:ring-1 focus:ring-emerald-500 dark:border-zinc-800 dark:bg-zinc-900/50 dark:text-white dark:focus:border-emerald-500 dark:focus:ring-emerald-500 transition-colors backdrop-blur-sm placeholder-zinc-400 dark:placeholder-zinc-600"
                                        placeholder="At least 6 characters"
                                        disabled={loading}
                                    />
                                </div>
                            </div>

                            <div className="pt-2">
                                <motion.button
                                    type="submit"
                                    disabled={loading}
                                    className="flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-600 py-2.5 text-sm font-semibold text-white shadow-sm shadow-emerald-600/20 transition-all hover:bg-emerald-500 disabled:opacity-60 disabled:cursor-not-allowed focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 focus-visible:ring-offset-2"
                                    whileHover={{ scale: loading ? 1 : 1.02, boxShadow: "0 8px 20px -8px rgba(16,185,129,0.5)" }}
                                    whileTap={{ scale: loading ? 1 : 0.98 }}
                                >
                                    {loading ? (
                                        <span className="flex items-center gap-2">
                                            <svg className="h-4 w-4 animate-spin" viewBox="0 0 24 24" fill="none">
                                                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                                                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z" />
                                            </svg>
                                            Creating account…
                                        </span>
                                    ) : (
                                        <>
                                            Create Account
                                            <ArrowRight className="h-4 w-4" />
                                        </>
                                    )}
                                </motion.button>
                            </div>
                        </form>
                    </motion.div>
                </Reveal>

                <Reveal delay={0.3}>
                    <p className="mt-8 text-center text-sm text-zinc-600 dark:text-zinc-400">
                        Already have an account?{" "}
                        <Link href="/login" className="font-semibold text-emerald-600 hover:text-emerald-500 dark:text-emerald-400 dark:hover:text-emerald-300 transition-colors">
                            Log in
                        </Link>
                    </p>
                </Reveal>
            </div>
        </main>
    );
}