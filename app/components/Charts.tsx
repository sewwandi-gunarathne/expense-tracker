"use client";

import {
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";
import { Transaction } from "../utils/storage";
import { formatCurrency } from "../utils/currency";

interface ChartsProps {
  transactions: Transaction[];
}

interface PieData {
  name: string;
  value: number;
}

interface BarData {
  month: string;
  income: number;
  expense: number;
}

interface BarDataWithOrder extends BarData {
  order: number;
}

interface PieLabelEntry {
  name?: string;
  percent?: number;
}

export default function Charts({ transactions }: ChartsProps) {
  const expensesByCategory = transactions
    .filter((transaction) => transaction.type === "expense")
    .reduce((acc: Record<string, number>, transaction) => {
      acc[transaction.category] =
        (acc[transaction.category] || 0) + transaction.amount;
      return acc;
    }, {});

  const pieData: PieData[] = Object.entries(expensesByCategory).map(
    ([name, value]) => ({
      name,
      value,
    }),
  );

  const monthlyData = transactions.reduce(
    (acc: Record<string, BarDataWithOrder>, transaction) => {
      const date = new Date(transaction.date);
      const monthKey = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}`;
      const monthLabel = date.toLocaleString("default", {
        month: "short",
        year: "numeric",
      });

      if (!acc[monthKey]) {
        acc[monthKey] = {
          month: monthLabel,
          income: 0,
          expense: 0,
          order: new Date(date.getFullYear(), date.getMonth(), 1).getTime(),
        };
      }

      if (transaction.type === "income") {
        acc[monthKey].income += transaction.amount;
      } else {
        acc[monthKey].expense += transaction.amount;
      }

      return acc;
    },
    {},
  );

  const barData: BarData[] = Object.values(monthlyData)
    .sort((a, b) => a.order - b.order)
    .map(({ order, ...data }) => data);

  const colors = ["#06b6d4", "#10b981", "#f59e0b", "#f97316", "#3b82f6", "#ef4444"];

  const renderCustomizedLabel = ({ name, percent }: PieLabelEntry) => {
    if (percent === undefined || percent < 0.07) return "";
    return `${name} ${(percent * 100).toFixed(0)}%`;
  };

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
      <div className="rounded-3xl border border-slate-200/80 bg-white/90 p-6 shadow-[0_18px_55px_-40px_rgba(15,23,42,0.8)] dark:border-slate-700 dark:bg-slate-900/70">
        <div className="mb-4 flex items-center justify-between gap-3">
          <div>
            <h3 className="text-lg font-semibold text-slate-900 dark:text-white">
              Expense Breakdown
            </h3>
            <p className="text-sm text-slate-500 dark:text-slate-400">
              Distribution by spending category
            </p>
          </div>
          <span className="rounded-full border border-cyan-200 bg-cyan-50 px-3 py-1 text-xs font-semibold text-cyan-700 dark:border-cyan-900 dark:bg-cyan-900/30 dark:text-cyan-300">
            {pieData.length} categories
          </span>
        </div>
        <ResponsiveContainer width="100%" height={300}>
          <PieChart>
            <Pie
              data={pieData}
              cx="50%"
              cy="50%"
              labelLine={false}
              label={renderCustomizedLabel}
              outerRadius={88}
              fill="#06b6d4"
              dataKey="value"
            >
              {pieData.map((_, index) => (
                <Cell key={`cell-${index}`} fill={colors[index % colors.length]} />
              ))}
            </Pie>
            <Tooltip
              formatter={(value) =>
                formatCurrency(
                  typeof value === "number" ? value : Number(value || 0),
                )
              }
              contentStyle={{
                borderRadius: "12px",
                border: "1px solid #cbd5e1",
                background: "rgba(255,255,255,0.95)",
              }}
            />
          </PieChart>
        </ResponsiveContainer>
      </div>

      <div className="rounded-3xl border border-slate-200/80 bg-white/90 p-6 shadow-[0_18px_55px_-40px_rgba(15,23,42,0.8)] dark:border-slate-700 dark:bg-slate-900/70">
        <div className="mb-4 flex items-center justify-between gap-3">
          <div>
            <h3 className="text-lg font-semibold text-slate-900 dark:text-white">
              Monthly Cashflow
            </h3>
            <p className="text-sm text-slate-500 dark:text-slate-400">
              Income vs expense over time
            </p>
          </div>
          <span className="rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700 dark:border-emerald-900 dark:bg-emerald-900/30 dark:text-emerald-300">
            {barData.length} months
          </span>
        </div>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={barData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#94a3b8" opacity={0.25} />
            <XAxis dataKey="month" tick={{ fill: "#64748b", fontSize: 12 }} />
            <YAxis tick={{ fill: "#64748b", fontSize: 12 }} />
            <Tooltip
              formatter={(value) =>
                formatCurrency(
                  typeof value === "number" ? value : Number(value || 0),
                )
              }
              contentStyle={{
                borderRadius: "12px",
                border: "1px solid #cbd5e1",
                background: "rgba(255,255,255,0.95)",
              }}
            />
            <Legend />
            <Bar dataKey="income" fill="#10B981" radius={[6, 6, 0, 0]} />
            <Bar dataKey="expense" fill="#EF4444" radius={[6, 6, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
