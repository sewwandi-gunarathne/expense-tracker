"use client";

import { ReactNode } from "react";
import { useRouter } from "next/navigation";
import { FaArrowLeft } from "react-icons/fa";

interface ShellStat {
  label: string;
  value: string;
}

interface PageShellProps {
  title: string;
  subtitle: string;
  icon: ReactNode;
  backLabel?: string;
  backHref?: string;
  actions?: ReactNode;
  stats?: ShellStat[];
  children: ReactNode;
}

export default function PageShell({
  title,
  subtitle,
  icon,
  backLabel = "Back to Dashboard",
  backHref = "/",
  actions,
  stats = [],
  children,
}: PageShellProps) {
  const router = useRouter();

  return (
    <div className="min-h-screen">
      <div className="mx-auto max-w-7xl px-4 py-8 md:py-10">
        <section className="relative overflow-hidden rounded-3xl border border-slate-200/70 bg-white/85 shadow-[0_18px_60px_-30px_rgba(15,23,42,0.55)] backdrop-blur-xl dark:border-slate-700/60 dark:bg-slate-900/75">
          <div className="pointer-events-none absolute -left-14 -top-20 h-56 w-56 rounded-full bg-cyan-300/35 blur-3xl dark:bg-cyan-500/30" />
          <div className="pointer-events-none absolute -right-10 top-0 h-52 w-52 rounded-full bg-emerald-300/30 blur-3xl dark:bg-emerald-500/30" />
          <div className="relative p-6 md:p-8">
            <button
              onClick={() => router.push(backHref)}
              className="inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white/70 px-4 py-2 text-sm font-medium text-slate-700 transition hover:-translate-y-0.5 hover:bg-white dark:border-slate-600 dark:bg-slate-800/80 dark:text-slate-200"
            >
              <FaArrowLeft className="text-xs" />
              {backLabel}
            </button>

            <div className="mt-6 flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
              <div className="max-w-2xl">
                <span className="inline-flex items-center gap-2 rounded-full border border-cyan-200 bg-cyan-50/80 px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-cyan-700 dark:border-cyan-800 dark:bg-cyan-950/50 dark:text-cyan-300">
                  {icon}
                  Smart Workspace
                </span>
                <h1 className="mt-3 text-3xl font-bold leading-tight text-slate-900 md:text-4xl dark:text-white">
                  {title}
                </h1>
                <p className="mt-3 max-w-xl text-sm leading-6 text-slate-600 md:text-base dark:text-slate-300">
                  {subtitle}
                </p>
              </div>
              {actions ? <div className="shrink-0">{actions}</div> : null}
            </div>

            {stats.length > 0 ? (
              <div className="mt-7 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {stats.map((stat) => (
                  <div
                    key={stat.label}
                    className="rounded-2xl border border-slate-200/80 bg-white/70 p-4 dark:border-slate-700 dark:bg-slate-800/60"
                  >
                    <p className="text-xs uppercase tracking-[0.12em] text-slate-500 dark:text-slate-400">
                      {stat.label}
                    </p>
                    <p className="mt-1 text-xl font-semibold text-slate-900 dark:text-white">
                      {stat.value}
                    </p>
                  </div>
                ))}
              </div>
            ) : null}
          </div>
        </section>

        <main className="mt-8">{children}</main>
      </div>
    </div>
  );
}
