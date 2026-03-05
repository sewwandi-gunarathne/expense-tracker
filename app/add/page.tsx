"use client";

import { useRouter } from "next/navigation";
import TransactionForm from "../components/TransactionForm";
import { FaArrowLeft } from "react-icons/fa";
import { loadTransactions, saveTransactions } from "../utils/storage";

// Define the Transaction type
interface Transaction {
  id: string;
  description: string;
  amount: number;
  type: "income" | "expense";
  category: string;
  date: string;
}

export default function AddTransaction() {
  const router = useRouter();

  const handleAddTransaction = (transaction: Transaction) => {
    const existing = loadTransactions();
    saveTransactions([transaction, ...existing]);
    router.push("/");
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="max-w-3xl mx-auto px-4 py-8">
        <button
          onClick={() => router.push("/")}
          className="flex items-center text-blue-500 mb-6 hover:text-blue-600"
        >
          <FaArrowLeft className="mr-2" /> Back to Dashboard
        </button>
        <TransactionForm onAddTransaction={handleAddTransaction} />
      </div>
    </div>
  );
}
