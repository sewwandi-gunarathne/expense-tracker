"use client";

import { useMemo } from "react";
import { useRouter } from "next/navigation";
import Charts from "../components/Charts";
import { useTransactions } from "../utils/storage";
import { FaChartLine, FaPlus, FaWallet } from "react-icons/fa";
import { formatCurrency } from "../utils/currency";
import PageShell from "../components/PageShell";

export default function Analytics() {
  const router = useRouter();
  const transactions = useTransactions();
  const expenseTotal = useMemo(
    () =>
      transactions
        .filter((transaction) => transaction.type === "expense")
        .reduce((sum, transaction) => sum + transaction.amount, 0),
    [transactions],
  );
  const monthsTracked = useMemo(
    () =>
      new Set(
        transactions.map((transaction) =>
          new Date(transaction.date).toLocaleString("default", {
            month: "short",
            year: "numeric",
          }),
        ),
      ).size,
    [transactions],
  );

  return (
    <PageShell
      title="Analytics Command Center"
      subtitle="Read your spending behavior at a glance with category concentration and monthly flow performance."
      icon={<FaChartLine />}
      actions={
        <button
          onClick={() => router.push("/add")}
          className="rounded-xl bg-slate-900 px-4 py-2 text-sm font-medium text-white transition hover:-translate-y-0.5 hover:bg-slate-800 dark:bg-cyan-500 dark:text-slate-900"
        >
          <span className="inline-flex items-center gap-2">
            <FaPlus />
            Add Transaction
          </span>
        </button>
      }
      stats={[
        {
          label: "Transactions",
          value: transactions.length.toString(),
        },
        {
          label: "Total Expenses",
          value: formatCurrency(expenseTotal),
        },
        {
          label: "Months Tracked",
          value: monthsTracked.toString(),
        },
      ]}
    >
      {transactions.length === 0 ? (
        <div className="rounded-3xl border border-dashed border-slate-300 bg-white/80 p-10 text-center shadow-sm dark:border-slate-600 dark:bg-slate-900/70">
          <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-cyan-100 text-cyan-700 dark:bg-cyan-900/40 dark:text-cyan-300">
            <FaWallet className="text-2xl" />
          </div>
          <h2 className="text-2xl font-semibold text-slate-900 dark:text-white">
            No analytics yet
          </h2>
          <p className="mx-auto mt-2 max-w-md text-slate-600 dark:text-slate-300">
            Add transactions first and this page will automatically build your
            expense categories and month-over-month comparisons.
          </p>
          <button
            onClick={() => router.push("/add")}
            className="mt-6 rounded-xl bg-cyan-600 px-5 py-2 text-sm font-medium text-white transition hover:-translate-y-0.5 hover:bg-cyan-700"
          >
            Add First Transaction
          </button>
        </div>
      ) : (
        <Charts transactions={transactions} />
      )}
    </PageShell>
  );
}
