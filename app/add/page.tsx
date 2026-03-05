"use client";

import { useRouter } from "next/navigation";
import TransactionForm from "../components/TransactionForm";
import { FaChartPie, FaListUl, FaPlusCircle } from "react-icons/fa";
import PageShell from "../components/PageShell";
import {
  createTransaction,
  TransactionInput,
  useTransactions,
} from "../utils/storage";

export default function AddTransaction() {
  const router = useRouter();
  const transactions = useTransactions();

  const handleAddTransaction = async (transaction: TransactionInput) => {
    await createTransaction(transaction);
    router.push("/");
  };

  return (
    <PageShell
      title="Capture a New Transaction"
      subtitle="Add income or expenses with AI-assisted categorization and keep your budget timeline clean from day one."
      icon={<FaPlusCircle />}
      actions={
        <div className="flex flex-wrap gap-3">
          <button
            onClick={() => router.push("/transactions")}
            className="rounded-xl border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-700 transition hover:-translate-y-0.5 hover:bg-slate-50 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-100"
          >
            <span className="inline-flex items-center gap-2">
              <FaListUl />
              View Transactions
            </span>
          </button>
          <button
            onClick={() => router.push("/analytics")}
            className="rounded-xl bg-slate-900 px-4 py-2 text-sm font-medium text-white transition hover:-translate-y-0.5 hover:bg-slate-800 dark:bg-cyan-500 dark:text-slate-900"
          >
            <span className="inline-flex items-center gap-2">
              <FaChartPie />
              Open Analytics
            </span>
          </button>
        </div>
      }
      stats={[
        {
          label: "Tracked Transactions",
          value: transactions.length.toString(),
        },
        {
          label: "Default Entry Date",
          value: new Date().toLocaleDateString(),
        },
        {
          label: "AI Category Assist",
          value: "Enabled",
        },
      ]}
    >
      <div className="mx-auto max-w-3xl">
        <TransactionForm onAddTransaction={handleAddTransaction} />
      </div>
    </PageShell>
  );
}
