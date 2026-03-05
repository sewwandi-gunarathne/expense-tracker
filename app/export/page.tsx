"use client";

import { useRouter } from "next/navigation";
import ExportButtons from "../components/ExportButtons";
import { useTransactions } from "../utils/storage";
import { FaArrowLeft } from "react-icons/fa";

export default function Export() {
  const router = useRouter();
  const transactions = useTransactions();

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="max-w-4xl mx-auto px-4 py-8">
        <button
          onClick={() => router.push("/")}
          className="flex items-center text-blue-500 mb-6 hover:text-blue-600"
        >
          <FaArrowLeft className="mr-2" /> Back to Dashboard
        </button>
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-8">
          <h1 className="text-2xl font-bold mb-6">Export Reports</h1>
          {transactions.length === 0 ? (
            <p className="text-gray-500 dark:text-gray-400 mb-6">
              You have no transactions yet. Add data before exporting reports.
            </p>
          ) : (
            <p className="text-gray-500 dark:text-gray-400 mb-6">
              Export your full transaction history as CSV or PDF.
            </p>
          )}
          <ExportButtons transactions={transactions} />
        </div>
      </div>
    </div>
  );
}
