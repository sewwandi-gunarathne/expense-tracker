"use client";

import { useRouter } from "next/navigation";
import ExportButtons from "../components/ExportButtons";
import { useTransactions } from "../utils/storage";
import { FaFileExport, FaFilePdf, FaTable, FaUpload } from "react-icons/fa";
import PageShell from "../components/PageShell";

export default function Export() {
  const router = useRouter();
  const transactions = useTransactions();

  return (
    <PageShell
      title="Export Studio"
      subtitle="Package your financial history into clean CSV or polished PDF reports for sharing, backup, or monthly reviews."
      icon={<FaFileExport />}
      actions={
        <button
          onClick={() => router.push("/transactions")}
          className="rounded-xl border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-700 transition hover:-translate-y-0.5 hover:bg-slate-50 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-100"
        >
          <span className="inline-flex items-center gap-2">
            <FaUpload />
            Review Ledger
          </span>
        </button>
      }
      stats={[
        {
          label: "Entries Ready",
          value: transactions.length.toString(),
        },
        {
          label: "CSV Format",
          value: "Structured",
        },
        {
          label: "PDF Summary",
          value: "Branded",
        },
      ]}
    >
      <div className="grid gap-5 lg:grid-cols-[1.25fr_0.75fr]">
        <section className="rounded-3xl border border-slate-200/80 bg-white/90 p-7 shadow-[0_18px_55px_-38px_rgba(15,23,42,0.8)] dark:border-slate-700 dark:bg-slate-900/70">
          <h2 className="text-2xl font-semibold text-slate-900 dark:text-white">
            Export Reports
          </h2>
          <p className="mt-2 text-slate-600 dark:text-slate-300">
            {transactions.length === 0
              ? "No transaction data yet. Add entries first to unlock file exports."
              : "Choose your preferred format below and download the latest ledger snapshot."}
          </p>
          <div className="mt-6">
            <ExportButtons transactions={transactions} />
          </div>
        </section>

        <aside className="rounded-3xl border border-slate-200/80 bg-white/80 p-6 dark:border-slate-700 dark:bg-slate-900/65">
          <h3 className="text-sm font-semibold uppercase tracking-[0.16em] text-slate-500 dark:text-slate-400">
            File Types
          </h3>
          <div className="mt-4 space-y-4">
            <div className="rounded-2xl border border-emerald-200 bg-emerald-50/70 p-4 dark:border-emerald-800 dark:bg-emerald-950/25">
              <p className="inline-flex items-center gap-2 text-sm font-semibold text-emerald-800 dark:text-emerald-300">
                <FaTable />
                CSV Export
              </p>
              <p className="mt-1 text-sm text-emerald-700/90 dark:text-emerald-200/90">
                Best for Excel, Google Sheets, and custom analysis.
              </p>
            </div>
            <div className="rounded-2xl border border-rose-200 bg-rose-50/70 p-4 dark:border-rose-900 dark:bg-rose-950/25">
              <p className="inline-flex items-center gap-2 text-sm font-semibold text-rose-800 dark:text-rose-300">
                <FaFilePdf />
                PDF Report
              </p>
              <p className="mt-1 text-sm text-rose-700/90 dark:text-rose-200/90">
                Best for sharing snapshots and monthly review packs.
              </p>
            </div>
          </div>
        </aside>
      </div>
    </PageShell>
  );
}
