import { exportToCSV, exportToPDF } from "../utils/exportHelpers";
import { FaFileCsv, FaFilePdf } from "react-icons/fa";
import { Transaction } from "../utils/storage";

interface ExportButtonsProps {
  transactions: Transaction[];
}

export default function ExportButtons({ transactions }: ExportButtonsProps) {
  const hasTransactions = transactions.length > 0;

  return (
    <div className="grid gap-4 sm:grid-cols-2">
      <button
        disabled={!hasTransactions}
        onClick={() => exportToCSV(transactions)}
        className="group rounded-2xl border border-emerald-300 bg-emerald-50/90 p-4 text-left transition hover:-translate-y-0.5 hover:bg-emerald-100 disabled:cursor-not-allowed disabled:opacity-50 dark:border-emerald-800 dark:bg-emerald-950/40 dark:hover:bg-emerald-950/55"
      >
        <div className="inline-flex items-center gap-2 text-emerald-800 dark:text-emerald-300">
          <span className="rounded-lg bg-white p-2 shadow-sm dark:bg-emerald-900/40">
            <FaFileCsv className="text-lg" />
          </span>
          <span className="text-sm font-semibold uppercase tracking-[0.12em]">
            Export CSV
          </span>
        </div>
        <p className="mt-3 text-sm text-emerald-700/90 dark:text-emerald-200/90">
          Ideal for spreadsheets, calculations, and custom dashboards.
        </p>
      </button>
      <button
        disabled={!hasTransactions}
        onClick={() => exportToPDF(transactions)}
        className="group rounded-2xl border border-rose-300 bg-rose-50/90 p-4 text-left transition hover:-translate-y-0.5 hover:bg-rose-100 disabled:cursor-not-allowed disabled:opacity-50 dark:border-rose-900 dark:bg-rose-950/40 dark:hover:bg-rose-950/55"
      >
        <div className="inline-flex items-center gap-2 text-rose-800 dark:text-rose-300">
          <span className="rounded-lg bg-white p-2 shadow-sm dark:bg-rose-900/40">
            <FaFilePdf className="text-lg" />
          </span>
          <span className="text-sm font-semibold uppercase tracking-[0.12em]">
            Export PDF
          </span>
        </div>
        <p className="mt-3 text-sm text-rose-700/90 dark:text-rose-200/90">
          Perfect for sharing monthly snapshots and printable reports.
        </p>
      </button>
    </div>
  );
}
