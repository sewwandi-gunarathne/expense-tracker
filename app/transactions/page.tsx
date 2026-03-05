"use client";

import { useRouter } from "next/navigation";
import TransactionList from "../components/TransactionList";
import {
  saveTransactions,
  Transaction,
  useTransactions,
} from "../utils/storage";
import { FaArrowLeft } from "react-icons/fa";
import toast from "react-hot-toast";

export default function Transactions() {
  const router = useRouter();
  const transactions: Transaction[] = useTransactions();

  const handleDelete = (id: string) => {
    const confirmed = window.confirm(
      "Delete this transaction? This action cannot be undone.",
    );
    if (!confirmed) return;

    const updated = transactions.filter((t) => t.id !== id);
    saveTransactions(updated);
    toast.success("Transaction deleted");
  };

  const handleEdit = (updatedTransaction: Transaction) => {
    const updated = transactions.map((t) =>
      t.id === updatedTransaction.id ? updatedTransaction : t,
    );
    saveTransactions(updated);
    toast.success("Transaction updated!");
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 py-8">
        <button
          onClick={() => router.push("/")}
          className="flex items-center text-blue-500 mb-6 hover:text-blue-600"
        >
          <FaArrowLeft className="mr-2" /> Back to Dashboard
        </button>
        <h1 className="text-2xl font-bold mb-6">All Transactions</h1>
        <TransactionList
          transactions={transactions}
          onDelete={handleDelete}
          onEdit={handleEdit}
        />
      </div>
    </div>
  );
}
