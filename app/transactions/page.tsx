"use client";

import { useMemo } from "react";
import { useRouter } from "next/navigation";
import TransactionList from "../components/TransactionList";
import {
  deleteTransaction,
  Transaction,
  updateTransaction,
  useTransactions,
} from "../utils/storage";
import { FaListAlt, FaPlus, FaWallet } from "react-icons/fa";
import toast from "react-hot-toast";
import { formatCurrency } from "../utils/currency";
import PageShell from "../components/PageShell";

export default function Transactions() {
  const router = useRouter();
  const transactions: Transaction[] = useTransactions();
  const volume = useMemo(
    () => transactions.reduce((sum, transaction) => sum + transaction.amount, 0),
    [transactions],
  );
  const incomeCount = useMemo(
    () => transactions.filter((transaction) => transaction.type === "income").length,
    [transactions],
  );
  const expenseCount = useMemo(
    () => transactions.filter((transaction) => transaction.type === "expense").length,
    [transactions],
  );

  const handleDelete = async (id: string) => {
    const confirmed = window.confirm(
      "Delete this transaction? This action cannot be undone.",
    );
    if (!confirmed) return;

    try {
      await deleteTransaction(id);
      toast.success("Transaction deleted");
    } catch (error) {
      console.error("Delete failed:", error);
      toast.error("Failed to delete transaction.");
    }
  };

  const handleEdit = async (updatedTransaction: Transaction) => {
    try {
      await updateTransaction(updatedTransaction.id, {
        description: updatedTransaction.description,
        amount: updatedTransaction.amount,
        type: updatedTransaction.type,
        category: updatedTransaction.category,
        date: updatedTransaction.date,
      });
      toast.success("Transaction updated!");
    } catch (error) {
      console.error("Update failed:", error);
      toast.error("Failed to update transaction.");
    }
  };

  return (
    <PageShell
      title="Transaction Ledger"
      subtitle="Search, edit, and clean your history with a faster workflow tailored for both mobile cards and desktop tables."
      icon={<FaListAlt />}
      actions={
        <button
          onClick={() => router.push("/add")}
          className="rounded-xl bg-slate-900 px-4 py-2 text-sm font-medium text-white transition hover:-translate-y-0.5 hover:bg-slate-800 dark:bg-cyan-500 dark:text-slate-900"
        >
          <span className="inline-flex items-center gap-2">
            <FaPlus />
            New Transaction
          </span>
        </button>
      }
      stats={[
        {
          label: "Income Entries",
          value: incomeCount.toString(),
        },
        {
          label: "Expense Entries",
          value: expenseCount.toString(),
        },
        {
          label: "Ledger Volume",
          value: formatCurrency(volume),
        },
      ]}
    >
      {transactions.length === 0 ? (
        <div className="rounded-3xl border border-dashed border-slate-300 bg-white/80 p-10 text-center shadow-sm dark:border-slate-600 dark:bg-slate-900/70">
          <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-cyan-100 text-cyan-700 dark:bg-cyan-900/40 dark:text-cyan-300">
            <FaWallet className="text-2xl" />
          </div>
          <h2 className="text-2xl font-semibold text-slate-900 dark:text-white">
            Your ledger is empty
          </h2>
          <p className="mx-auto mt-2 max-w-md text-slate-600 dark:text-slate-300">
            Start by adding transactions. Once entries exist, this page gives
            you full search, filter, edit, and delete controls.
          </p>
          <button
            onClick={() => router.push("/add")}
            className="mt-6 rounded-xl bg-cyan-600 px-5 py-2 text-sm font-medium text-white transition hover:-translate-y-0.5 hover:bg-cyan-700"
          >
            Add First Transaction
          </button>
        </div>
      ) : (
        <TransactionList
          transactions={transactions}
          onDelete={handleDelete}
          onEdit={handleEdit}
        />
      )}
    </PageShell>
  );
}
