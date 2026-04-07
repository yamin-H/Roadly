"use client";

import { Route, SunMedium, MoonStar, LogOut } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";
import { useTheme } from "../providers/ThemeProvider";
import { createClient } from "../../../lib/supabase/client";
import { useRouter } from "next/navigation";
import type { User } from "@supabase/supabase-js";

export default function Header() {
    const { theme, toggleTheme } = useTheme();
    const [user, setUser] = useState<User | null>(null);
    const router = useRouter();
    const supabase = createClient();

    useEffect(() => {
        const syncUser = async (user: User | null) => {
            if (user) {
                try {
                    await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/users/sync`, {
                        method: "POST",
                        headers: { "Content-Type": "application/json" },
                        body: JSON.stringify({
                            id: user.id,
                            email: user.email,
                            name: user.user_metadata?.full_name || user.email?.split("@")[0],
                        }),
                    });
                } catch (err) {
                    console.error("Failed to sync user with backend:", err);
                }
            }
        };

        supabase.auth.getUser().then(({ data }) => {
            setUser(data.user);
            syncUser(data.user);
        });

        const { data: listener } = supabase.auth.onAuthStateChange((_event, session) => {
            const newUser = session?.user ?? null;
            setUser(newUser);
            syncUser(newUser);
        });

        return () => listener.subscription.unsubscribe();
    }, []);

    async function handleLogout() {
        await supabase.auth.signOut();
        router.push("/");
    }

    return (
        <nav className="w-screen h-15 sticky top-0 z-50 bg-[#f0faf4]/70 dark:bg-[#0a120e]/70 border-b border-zinc-200/60 dark:border-zinc-800/60 backdrop-blur-xl transition-colors duration-300">
            <div className="w-[62%] flex mx-auto h-full justify-between px-5">
                <Link href="/" className="flex gap-2 justify-center items-center">
                    <div className="bg-white dark:bg-zinc-900 p-2 rounded-xl border border-gray-100 dark:border-zinc-800 shadow">
                        <Route size={22} color="green" />
                    </div>
                    <span className="text-lg tracking-tight font-semibold text-zinc-900 dark:text-white">Roadly</span>
                </Link>

                <div className="flex gap-1 items-center">
                    <nav className="flex items-center gap-2 text-sm font-medium text-zinc-600 dark:text-zinc-300 sm:flex">
                        <Link href="/features" className="rounded-full px-3 py-1.5 transition hover:text-zinc-950 hover:bg-zinc-100 dark:hover:bg-zinc-900 dark:hover:text-white">
                            Features
                        </Link>
                        <Link href="/pricing" className="rounded-full px-3 py-1.5 transition hover:text-zinc-950 hover:bg-zinc-100 dark:hover:bg-zinc-900 dark:hover:text-white">
                            Pricing
                        </Link>
                        <Link href="/about" className="rounded-full px-3 py-1.5 transition hover:text-zinc-950 hover:bg-zinc-100 dark:hover:bg-zinc-900 dark:hover:text-white">
                            About
                        </Link>
                        <Link href="/teams" className="rounded-full px-3 py-1.5 transition hover:text-zinc-950 hover:bg-zinc-100 dark:hover:bg-zinc-900 dark:hover:text-white">
                            Teams
                        </Link>

                        {user && (
                            <Link href="/dashboard" className="rounded-full px-3 py-1.5 font-bold text-emerald-600 dark:text-emerald-400 transition hover:bg-emerald-50 dark:hover:bg-emerald-500/10">
                                My Roadmaps
                            </Link>
                        )}

                        {/* Dark mode toggle */}
                        <button
                            onClick={toggleTheme}
                            aria-label="Toggle dark mode"
                            className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-950 text-zinc-700 dark:text-zinc-300 shadow-sm transition hover:bg-zinc-100 dark:hover:bg-zinc-900 hover:text-zinc-900 dark:hover:text-white focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-emerald-500/40"
                        >
                            {theme === "dark" ? <SunMedium size={18} /> : <MoonStar size={18} />}
                        </button>

                        {user ? (
                            <button
                                onClick={handleLogout}
                                className="flex items-center gap-2 rounded-full border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-900 px-4 py-2 text-sm font-medium text-zinc-700 dark:text-zinc-300 hover:text-red-600 dark:hover:text-red-400 transition-colors cursor-pointer"
                            >
                                <LogOut size={14} />
                                Log out
                            </button>
                        ) : (
                            <>
                                <Link
                                    href="/login"
                                    className="hidden rounded-full px-4 py-2 text-sm font-medium text-zinc-700 dark:text-zinc-300 transition hover:text-zinc-950 dark:hover:text-white sm:inline-flex"
                                >
                                    Log in
                                </Link>
                                <Link
                                    href="/signup"
                                    className="bg-emerald-600 text-white px-5 py-2 rounded-full shadow cursor-pointer hover:bg-emerald-500 transition-colors duration-200"
                                >
                                    Get Started
                                </Link>
                            </>
                        )}
                    </nav>
                </div>
            </div>
        </nav>
    );
}