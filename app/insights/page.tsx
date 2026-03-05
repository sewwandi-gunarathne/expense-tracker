"use client";

import { useRouter } from "next/navigation";
import AIInsights from "../components/AIInsights";
import { useTransactions } from "../utils/storage";
import { FaBrain, FaChartLine, FaPlus, FaRobot } from "react-icons/fa";
import PageShell from "../components/PageShell";

export default function Insights() {
  const router = useRouter();
  const transactions = useTransactions();

  return (
    <PageShell
      title="AI Insight Lab"
      subtitle="Let the model scan your ledger for patterns, pressure points, and next-month spend forecasts."
      icon={<FaBrain />}
      actions={
        <button
          onClick={() => router.push("/analytics")}
          className="rounded-xl border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-700 transition hover:-translate-y-0.5 hover:bg-slate-50 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-100"
        >
          <span className="inline-flex items-center gap-2">
            <FaChartLine />
            View Analytics
          </span>
        </button>
      }
      stats={[
        {
          label: "Data Points",
          value: transactions.length.toString(),
        },
        {
          label: "Insight Engine",
          value: "Live",
        },
        {
          label: "Forecast Scope",
          value: "Next Month",
        },
      ]}
    >
      {transactions.length === 0 ? (
        <div className="rounded-3xl border border-dashed border-slate-300 bg-white/80 p-10 text-center shadow-sm dark:border-slate-600 dark:bg-slate-900/70">
          <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-cyan-100 text-cyan-700 dark:bg-cyan-900/40 dark:text-cyan-300">
            <FaRobot className="text-2xl" />
          </div>
          <h2 className="text-2xl font-semibold text-slate-900 dark:text-white">
            No insights available yet
          </h2>
          <p className="mx-auto mt-2 max-w-md text-slate-600 dark:text-slate-300">
            Add a few transactions first. Once data exists, this page will
            generate smart observations and prediction trends instantly.
          </p>
          <button
            onClick={() => router.push("/add")}
            className="mt-6 rounded-xl bg-cyan-600 px-5 py-2 text-sm font-medium text-white transition hover:-translate-y-0.5 hover:bg-cyan-700"
          >
            <span className="inline-flex items-center gap-2">
              <FaPlus />
              Add Transaction
            </span>
          </button>
        </div>
      ) : (
        <AIInsights transactions={transactions} />
      )}
    </PageShell>
  );
}
