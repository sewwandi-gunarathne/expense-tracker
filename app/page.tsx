"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { IconType } from "react-icons";
import Header from "./components/Header";
import { Transaction, useTransactions } from "./utils/storage";
import { formatCurrency } from "./utils/currency";
import {
  FaCalendarAlt,
  FaChartLine,
  FaFileExport,
  FaList,
  FaPlus,
  FaRobot,
  FaWallet,
  FaBullseye,
} from "react-icons/fa";

interface Totals {
  balance: number;
  income: number;
  expense: number;
}

interface QuickAction {
  label: string;
  description: string;
  href: string;
  icon: IconType;
  cardClass: string;
  iconClass: string;
}

export default function Dashboard() {
  const router = useRouter();
  const [darkMode, setDarkMode] = useState<boolean>(() =>
    typeof window !== "undefined"
      ? localStorage.getItem("darkMode") === "true"
      : false,
  );
  const transactions: Transaction[] = useTransactions();

  useEffect(() => {
    document.documentElement.classList.toggle("dark", darkMode);
    localStorage.setItem("darkMode", String(darkMode));
  }, [darkMode]);

  const totals: Totals = useMemo(
    () =>
      transactions.reduce(
        (acc, transaction) => {
          if (transaction.type === "income") {
            acc.income += transaction.amount;
            acc.balance += transaction.amount;
          } else {
            acc.expense += transaction.amount;
            acc.balance -= transaction.amount;
          }
          return acc;
        },
        { balance: 0, income: 0, expense: 0 },
      ),
    [transactions],
  );

  const recentTransactions = useMemo(
    () => transactions.slice(0, 5),
    [transactions],
  );

  const currentMonth = useMemo(
    () =>
      new Date().toLocaleString("en-LK", {
        month: "long",
        year: "numeric",
      }),
    [],
  );

  const savingsRate =
    totals.income > 0
      ? Math.max(0, ((totals.income - totals.expense) / totals.income) * 100)
      : 0;

  const averageEntry =
    transactions.length > 0
      ? transactions.reduce((sum, transaction) => sum + transaction.amount, 0) /
        transactions.length
      : 0;

  const topExpenseCategory = useMemo(() => {
    const byCategory = transactions
      .filter((transaction) => transaction.type === "expense")
      .reduce((acc: Record<string, number>, transaction) => {
        acc[transaction.category] =
          (acc[transaction.category] || 0) + transaction.amount;
        return acc;
      }, {});

    const topCategory = Object.entries(byCategory).sort((a, b) => b[1] - a[1])[0];
    return {
      name: topCategory?.[0] || "No expense data",
      amount: topCategory?.[1] || 0,
    };
  }, [transactions]);

  const thisMonthFlow = useMemo(() => {
    const now = new Date();
    return transactions
      .filter((transaction) => {
        const date = new Date(transaction.date);
        return (
          date.getMonth() === now.getMonth() &&
          date.getFullYear() === now.getFullYear()
        );
      })
      .reduce(
        (acc, transaction) => {
          if (transaction.type === "income") {
            acc.income += transaction.amount;
          } else {
            acc.expense += transaction.amount;
          }
          return acc;
        },
        { income: 0, expense: 0 },
      );
  }, [transactions]);

  const quickActions: QuickAction[] = [
    {
      label: "Analytics",
      description: "Visualize trends",
      href: "/analytics",
      icon: FaChartLine,
      cardClass:
        "border-cyan-200 bg-cyan-50/70 hover:bg-cyan-100 dark:border-cyan-900 dark:bg-cyan-950/30 dark:hover:bg-cyan-950/45",
      iconClass: "text-cyan-700 dark:text-cyan-300",
    },
    {
      label: "Add",
      description: "Capture a new entry",
      href: "/add",
      icon: FaPlus,
      cardClass:
        "border-emerald-200 bg-emerald-50/70 hover:bg-emerald-100 dark:border-emerald-900 dark:bg-emerald-950/30 dark:hover:bg-emerald-950/45",
      iconClass: "text-emerald-700 dark:text-emerald-300",
    },
    {
      label: "Ledger",
      description: "Search and edit",
      href: "/transactions",
      icon: FaList,
      cardClass:
        "border-amber-200 bg-amber-50/70 hover:bg-amber-100 dark:border-amber-900 dark:bg-amber-950/30 dark:hover:bg-amber-950/45",
      iconClass: "text-amber-700 dark:text-amber-300",
    },
    {
      label: "Insights",
      description: "AI predictions",
      href: "/insights",
      icon: FaRobot,
      cardClass:
        "border-fuchsia-200 bg-fuchsia-50/70 hover:bg-fuchsia-100 dark:border-fuchsia-900 dark:bg-fuchsia-950/30 dark:hover:bg-fuchsia-950/45",
      iconClass: "text-fuchsia-700 dark:text-fuchsia-300",
    },
    {
      label: "Export",
      description: "CSV and PDF",
      href: "/export",
      icon: FaFileExport,
      cardClass:
        "border-rose-200 bg-rose-50/70 hover:bg-rose-100 dark:border-rose-900 dark:bg-rose-950/30 dark:hover:bg-rose-950/45",
      iconClass: "text-rose-700 dark:text-rose-300",
    },
  ];

  return (
    <div className="min-h-screen">
      <div className="mx-auto max-w-7xl px-4 py-8 md:py-10">
        <Header
          totalBalance={totals.balance}
          totalIncome={totals.income}
          totalExpense={totals.expense}
          darkMode={darkMode}
          toggleDarkMode={() => setDarkMode((prev) => !prev)}
        />

        <section className="mb-8 grid grid-cols-1 gap-4 md:grid-cols-3">
          <article className="rounded-2xl border border-slate-200/80 bg-white/85 p-5 shadow-[0_18px_45px_-40px_rgba(15,23,42,0.9)] dark:border-slate-700 dark:bg-slate-900/65">
            <div className="mb-2 inline-flex items-center gap-2 text-sm font-semibold text-cyan-700 dark:text-cyan-300">
              <FaCalendarAlt />
              Active Period
            </div>
            <p className="text-xl font-semibold text-slate-900 dark:text-white">
              {currentMonth}
            </p>
            <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
              Live snapshot across all recorded entries.
            </p>
          </article>

          <article className="rounded-2xl border border-slate-200/80 bg-white/85 p-5 shadow-[0_18px_45px_-40px_rgba(15,23,42,0.9)] dark:border-slate-700 dark:bg-slate-900/65">
            <div className="mb-2 inline-flex items-center gap-2 text-sm font-semibold text-emerald-700 dark:text-emerald-300">
              <FaWallet />
              Savings Rate
            </div>
            <p className="text-xl font-semibold text-slate-900 dark:text-white">
              {savingsRate.toFixed(1)}%
            </p>
            <div className="mt-3 h-2 overflow-hidden rounded-full bg-slate-200 dark:bg-slate-700">
              <div
                className="h-full rounded-full bg-emerald-500"
                style={{ width: `${Math.min(100, savingsRate)}%` }}
              />
            </div>
          </article>

          <article className="rounded-2xl border border-slate-200/80 bg-white/85 p-5 shadow-[0_18px_45px_-40px_rgba(15,23,42,0.9)] dark:border-slate-700 dark:bg-slate-900/65">
            <div className="mb-2 inline-flex items-center gap-2 text-sm font-semibold text-amber-700 dark:text-amber-300">
              <FaBullseye />
              Average Entry
            </div>
            <p className="text-xl font-semibold text-slate-900 dark:text-white">
              {formatCurrency(averageEntry)}
            </p>
            <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
              Based on {transactions.length} transactions.
            </p>
          </article>
        </section>

        <section className="mb-8">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-xl font-semibold text-slate-900 dark:text-white">
              Quick Navigation
            </h2>
            <p className="text-sm text-slate-500 dark:text-slate-400">
              Jump straight into any workflow
            </p>
          </div>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {quickActions.map((action) => (
              <button
                key={action.label}
                onClick={() => router.push(action.href)}
                className={`rounded-2xl border p-4 text-left transition hover:-translate-y-1 ${action.cardClass}`}
              >
                <div className={`mb-3 inline-flex rounded-xl bg-white/90 p-2 dark:bg-slate-900/70 ${action.iconClass}`}>
                  <action.icon className="text-lg" />
                </div>
                <p className="text-base font-semibold text-slate-900 dark:text-white">
                  {action.label}
                </p>
                <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
                  {action.description}
                </p>
              </button>
            ))}
          </div>
        </section>

        <section className="grid grid-cols-1 gap-5 lg:grid-cols-[1.2fr_0.8fr]">
          <article className="rounded-3xl border border-slate-200/80 bg-white/90 p-6 shadow-[0_18px_55px_-40px_rgba(15,23,42,0.85)] dark:border-slate-700 dark:bg-slate-900/70">
            <div className="mb-4 flex items-center justify-between gap-3">
              <h2 className="text-xl font-semibold text-slate-900 dark:text-white">
                Recent Transactions
              </h2>
              <button
                onClick={() => router.push("/transactions")}
                className="rounded-full border border-slate-300 px-3 py-1 text-sm font-medium text-slate-700 transition hover:bg-slate-100 dark:border-slate-600 dark:text-slate-200 dark:hover:bg-slate-800"
              >
                View All
              </button>
            </div>

            <div className="space-y-3">
              {recentTransactions.length > 0 ? (
                recentTransactions.map((transaction) => (
                  <div
                    key={transaction.id}
                    className="flex items-center justify-between rounded-2xl border border-slate-200 bg-slate-50/75 p-3 dark:border-slate-700 dark:bg-slate-800/60"
                  >
                    <div>
                      <p className="font-medium text-slate-900 dark:text-white">
                        {transaction.description}
                      </p>
                      <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                        {new Date(transaction.date).toLocaleDateString()} - {transaction.category}
                      </p>
                    </div>
                    <p
                      className={`text-sm font-semibold ${
                        transaction.type === "income"
                          ? "text-emerald-600 dark:text-emerald-300"
                          : "text-rose-600 dark:text-rose-300"
                      }`}
                    >
                      {transaction.type === "income" ? "+" : "-"}
                      {formatCurrency(transaction.amount)}
                    </p>
                  </div>
                ))
              ) : (
                <div className="rounded-2xl border border-dashed border-slate-300 p-8 text-center dark:border-slate-600">
                  <p className="font-medium text-slate-700 dark:text-slate-200">
                    No transactions yet
                  </p>
                  <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                    Add your first entry to unlock analytics and AI insights.
                  </p>
                  <button
                    onClick={() => router.push("/add")}
                    className="mt-4 rounded-xl bg-cyan-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-cyan-700"
                  >
                    Add First Transaction
                  </button>
                </div>
              )}
            </div>
          </article>

          <aside className="space-y-4">
            <article className="rounded-3xl border border-slate-200/80 bg-white/90 p-5 shadow-[0_18px_45px_-40px_rgba(15,23,42,0.8)] dark:border-slate-700 dark:bg-slate-900/70">
              <h3 className="text-sm font-semibold uppercase tracking-[0.14em] text-slate-500 dark:text-slate-400">
                Monthly Pulse
              </h3>
              <div className="mt-3 space-y-2">
                <div className="flex items-center justify-between rounded-xl bg-slate-50 px-3 py-2 dark:bg-slate-800/70">
                  <span className="text-sm text-slate-600 dark:text-slate-300">Income</span>
                  <span className="text-sm font-semibold text-emerald-600 dark:text-emerald-300">
                    {formatCurrency(thisMonthFlow.income)}
                  </span>
                </div>
                <div className="flex items-center justify-between rounded-xl bg-slate-50 px-3 py-2 dark:bg-slate-800/70">
                  <span className="text-sm text-slate-600 dark:text-slate-300">Expense</span>
                  <span className="text-sm font-semibold text-rose-600 dark:text-rose-300">
                    {formatCurrency(thisMonthFlow.expense)}
                  </span>
                </div>
                <div className="flex items-center justify-between rounded-xl bg-slate-100 px-3 py-2 dark:bg-slate-700/70">
                  <span className="text-sm text-slate-700 dark:text-slate-200">Net</span>
                  <span
                    className={`text-sm font-semibold ${
                      thisMonthFlow.income - thisMonthFlow.expense >= 0
                        ? "text-emerald-700 dark:text-emerald-300"
                        : "text-rose-700 dark:text-rose-300"
                    }`}
                  >
                    {formatCurrency(thisMonthFlow.income - thisMonthFlow.expense)}
                  </span>
                </div>
              </div>
            </article>

            <article className="rounded-3xl border border-slate-200/80 bg-white/90 p-5 shadow-[0_18px_45px_-40px_rgba(15,23,42,0.8)] dark:border-slate-700 dark:bg-slate-900/70">
              <h3 className="text-sm font-semibold uppercase tracking-[0.14em] text-slate-500 dark:text-slate-400">
                Spend Focus
              </h3>
              <p className="mt-3 text-lg font-semibold text-slate-900 dark:text-white">
                {topExpenseCategory.name}
              </p>
              <p className="text-sm text-slate-500 dark:text-slate-400">
                {topExpenseCategory.amount > 0
                  ? `${formatCurrency(topExpenseCategory.amount)} total`
                  : "Add expense data to identify your top category."}
              </p>
              <button
                onClick={() => router.push("/insights")}
                className="mt-4 w-full rounded-xl border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-100 dark:border-slate-600 dark:text-slate-200 dark:hover:bg-slate-800"
              >
                Open AI Insights
              </button>
            </article>
          </aside>
        </section>
      </div>
    </div>
  );
}
