"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import Header from "./components/Header";
import { Transaction, useTransactions } from "./utils/storage";
import {
  FaChartLine,
  FaPlus,
  FaList,
  FaRobot,
  FaFileExport,
} from "react-icons/fa";

interface Totals {
  balance: number;
  income: number;
  expense: number;
}

export default function Dashboard() {
  const router = useRouter();
  const [darkMode, setDarkMode] = useState<boolean>(() =>
    typeof window !== "undefined"
      ? localStorage.getItem("darkMode") === "true"
      : false,
  );
  const transactions: Transaction[] = useTransactions();
  const recentTransactions = useMemo(() => transactions.slice(0, 5), [transactions]);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", darkMode);
    localStorage.setItem("darkMode", String(darkMode));
  }, [darkMode]);

  const toggleDarkMode = () => {
    setDarkMode((prev) => !prev);
  };

  const totals: Totals = transactions.reduce(
    (acc, t) => {
      if (t.type === "income") {
        acc.income += t.amount;
        acc.balance += t.amount;
      } else {
        acc.expense += t.amount;
        acc.balance -= t.amount;
      }
      return acc;
    },
    { balance: 0, income: 0, expense: 0 },
  );

  const formatCurrency = (amount: number): string => {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
    }).format(amount);
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 py-8">
        <Header
          totalBalance={totals.balance}
          totalIncome={totals.income}
          totalExpense={totals.expense}
          darkMode={darkMode}
          toggleDarkMode={toggleDarkMode}
        />

        <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-8">
          <button
            onClick={() => router.push("/analytics")}
            className="p-4 bg-white dark:bg-gray-800 rounded-xl shadow-lg hover:shadow-xl transition"
          >
            <FaChartLine className="text-2xl text-blue-500 mx-auto mb-2" />
            <span className="block text-sm">Analytics</span>
          </button>
          <button
            onClick={() => router.push("/add")}
            className="p-4 bg-white dark:bg-gray-800 rounded-xl shadow-lg hover:shadow-xl transition"
          >
            <FaPlus className="text-2xl text-green-500 mx-auto mb-2" />
            <span className="block text-sm">Add</span>
          </button>
          <button
            onClick={() => router.push("/transactions")}
            className="p-4 bg-white dark:bg-gray-800 rounded-xl shadow-lg hover:shadow-xl transition"
          >
            <FaList className="text-2xl text-purple-500 mx-auto mb-2" />
            <span className="block text-sm">All Txns</span>
          </button>
          <button
            onClick={() => router.push("/insights")}
            className="p-4 bg-white dark:bg-gray-800 rounded-xl shadow-lg hover:shadow-xl transition"
          >
            <FaRobot className="text-2xl text-orange-500 mx-auto mb-2" />
            <span className="block text-sm">AI Insights</span>
          </button>
          <button
            onClick={() => router.push("/export")}
            className="p-4 bg-white dark:bg-gray-800 rounded-xl shadow-lg hover:shadow-xl transition"
          >
            <FaFileExport className="text-2xl text-red-500 mx-auto mb-2" />
            <span className="block text-sm">Export</span>
          </button>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-xl font-semibold">Recent Transactions</h2>
            <button
              onClick={() => router.push("/transactions")}
              className="text-blue-500 hover:text-blue-600"
            >
              View All &rarr;
            </button>
          </div>
          <div className="space-y-3">
            {recentTransactions.length > 0 ? (
              recentTransactions.map((t) => (
                <div
                  key={t.id}
                  className="flex justify-between items-center p-2 hover:bg-gray-50 dark:hover:bg-gray-700 rounded"
                >
                  <div>
                    <p className="font-medium">{t.description}</p>
                    <p className="text-sm text-gray-500">{t.category}</p>
                  </div>
                  <p
                    className={
                      t.type === "income"
                        ? "text-green-600 font-semibold"
                        : "text-red-600 font-semibold"
                    }
                  >
                    {t.type === "income" ? "+" : "-"}
                    {formatCurrency(t.amount).replace("$", "")}
                  </p>
                </div>
              ))
            ) : (
              <p className="text-center text-gray-500 py-4">
                No transactions yet. Click &quot;Add&quot; to get started!
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
