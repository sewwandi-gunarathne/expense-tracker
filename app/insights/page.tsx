"use client";

import { useRouter } from "next/navigation";
import AIInsights from "../components/AIInsights";
import { useTransactions } from "../utils/storage";
import { FaArrowLeft } from "react-icons/fa";

export default function Insights() {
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
        {transactions.length === 0 ? (
          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-8 text-center">
            <h1 className="text-2xl font-bold mb-2">AI Insights</h1>
            <p className="text-gray-500 dark:text-gray-400 mb-6">
              Add transactions first, then come back for pattern detection and
              next-month predictions.
            </p>
            <button
              onClick={() => router.push("/add")}
              className="px-5 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
            >
              Add Transaction
            </button>
          </div>
        ) : (
          <AIInsights transactions={transactions} />
        )}
      </div>
    </div>
  );
}
