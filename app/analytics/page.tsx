"use client";

import { useRouter } from "next/navigation";
import Charts from "../components/Charts";
import { useTransactions } from "../utils/storage";
import { FaArrowLeft } from "react-icons/fa";

export default function Analytics() {
  const router = useRouter();
  const transactions = useTransactions();

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 py-8">
        <button
          onClick={() => router.push("/")}
          className="flex items-center text-blue-500 mb-6 hover:text-blue-600"
        >
          <FaArrowLeft className="mr-2" /> Back to Dashboard
        </button>
        <h1 className="text-2xl font-bold mb-6">Analytics Dashboard</h1>
        {transactions.length === 0 ? (
          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-8 text-center">
            <h2 className="text-xl font-semibold mb-2">No data to visualize yet</h2>
            <p className="text-gray-500 dark:text-gray-400 mb-6">
              Add a few transactions to unlock category and monthly trend charts.
            </p>
            <button
              onClick={() => router.push("/add")}
              className="px-5 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
            >
              Add Transaction
            </button>
          </div>
        ) : (
          <Charts transactions={transactions} />
        )}
      </div>
    </div>
  );
}
