import { FaSun, FaMoon, FaWallet, FaArrowUp, FaArrowDown } from "react-icons/fa";
import { formatCurrency } from "../utils/currency";

interface HeaderProps {
  totalBalance: number;
  totalIncome: number;
  totalExpense: number;
  darkMode: boolean;
  toggleDarkMode: () => void;
}

export default function Header({
  totalBalance,
  totalIncome,
  totalExpense,
  darkMode,
  toggleDarkMode,
}: HeaderProps) {
  return (
    <header className="relative mb-8 overflow-hidden rounded-3xl border border-slate-200/80 bg-white/85 p-6 shadow-[0_22px_60px_-38px_rgba(15,23,42,0.82)] backdrop-blur-xl dark:border-slate-700 dark:bg-slate-900/70 md:p-8">
      <div className="pointer-events-none absolute -left-20 -top-20 h-56 w-56 rounded-full bg-cyan-300/35 blur-3xl dark:bg-cyan-500/30" />
      <div className="pointer-events-none absolute -right-12 top-0 h-44 w-44 rounded-full bg-emerald-300/30 blur-3xl dark:bg-emerald-500/25" />

      <div className="relative">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-cyan-200 bg-cyan-50 px-3 py-1 text-xs font-semibold uppercase tracking-[0.16em] text-cyan-700 dark:border-cyan-900 dark:bg-cyan-950/40 dark:text-cyan-300">
              <FaWallet />
              AI Expense Tracker
            </span>
            <h1 className="mt-3 text-3xl font-bold leading-tight text-slate-900 md:text-4xl dark:text-white">
              Finance cockpit for faster, smarter money decisions
            </h1>
            <p className="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-300 md:text-base">
              Monitor balance health, compare income vs expense, and jump directly
              to analytics, insights, and exports from one command center.
            </p>
          </div>

          <button
            onClick={toggleDarkMode}
            className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white/80 px-3 py-2 text-sm font-medium text-slate-700 transition hover:-translate-y-0.5 hover:bg-white dark:border-slate-600 dark:bg-slate-800/75 dark:text-slate-200"
            aria-label="Toggle dark mode"
          >
            {darkMode ? (
              <>
                <FaSun className="text-amber-500" />
                Light Mode
              </>
            ) : (
              <>
                <FaMoon className="text-slate-700 dark:text-slate-200" />
                Dark Mode
              </>
            )}
          </button>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-3">
          <article className="rounded-2xl border border-cyan-200 bg-cyan-50/75 p-4 dark:border-cyan-900 dark:bg-cyan-950/30">
            <p className="text-xs font-semibold uppercase tracking-[0.12em] text-cyan-700 dark:text-cyan-300">
              Total Balance
            </p>
            <p className="mt-1 text-2xl font-bold text-slate-900 dark:text-white">
              {formatCurrency(totalBalance)}
            </p>
          </article>

          <article className="rounded-2xl border border-emerald-200 bg-emerald-50/75 p-4 dark:border-emerald-900 dark:bg-emerald-950/30">
            <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.12em] text-emerald-700 dark:text-emerald-300">
              <FaArrowUp />
              Total Income
            </p>
            <p className="mt-1 text-2xl font-bold text-emerald-700 dark:text-emerald-300">
              {formatCurrency(totalIncome)}
            </p>
          </article>

          <article className="rounded-2xl border border-rose-200 bg-rose-50/75 p-4 dark:border-rose-900 dark:bg-rose-950/30">
            <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.12em] text-rose-700 dark:text-rose-300">
              <FaArrowDown />
              Total Expense
            </p>
            <p className="mt-1 text-2xl font-bold text-rose-700 dark:text-rose-300">
              {formatCurrency(totalExpense)}
            </p>
          </article>
        </div>
      </div>
    </header>
  );
}
