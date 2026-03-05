import { useState } from "react";
import { categorizeTransaction } from "../utils/aiHelpers";
import toast from "react-hot-toast";
import { TransactionInput } from "../utils/storage";
import { FaArrowRight, FaMagic, FaPlusCircle } from "react-icons/fa";

interface TransactionFormProps {
  onAddTransaction: (transaction: TransactionInput) => Promise<void> | void;
}

export default function TransactionForm({
  onAddTransaction,
}: TransactionFormProps) {
  const [formData, setFormData] = useState({
    description: "",
    amount: "",
    type: "expense" as "income" | "expense",
    category: "",
    date: new Date().toISOString().split("T")[0],
  });
  const [isCategorizing, setIsCategorizing] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const categories: Record<"income" | "expense", string[]> = {
    income: ["Salary", "Freelance", "Investment", "Gift", "Other"],
    expense: [
      "Food & Dining",
      "Transportation",
      "Shopping",
      "Entertainment",
      "Bills & Utilities",
      "Healthcare",
      "Education",
      "Other",
    ],
  };

  const handleDescriptionBlur = async () => {
    if (!formData.description || formData.category) return;

    setIsCategorizing(true);
    try {
      const suggestedCategory = await categorizeTransaction(
        formData.description,
      );
      setFormData((prev) => ({ ...prev, category: suggestedCategory }));
      toast.success("AI suggested a category!");
    } catch (error) {
      console.error("Categorization failed:", error);
    } finally {
      setIsCategorizing(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (
      !formData.description ||
      !formData.amount ||
      !formData.category ||
      !formData.date
    ) {
      toast.error("Please fill all fields");
      return;
    }

    setIsSubmitting(true);
    try {
      await onAddTransaction({
        description: formData.description.trim(),
        amount: parseFloat(formData.amount),
        type: formData.type,
        category: formData.category,
        date: formData.date,
      });

      setFormData({
        description: "",
        amount: "",
        type: "expense",
        category: "",
        date: new Date().toISOString().split("T")[0],
      });

      toast.success("Transaction added!");
    } catch (error) {
      console.error("Failed to add transaction:", error);
      toast.error("Failed to add transaction. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="relative overflow-hidden rounded-3xl border border-slate-200/80 bg-white/90 p-6 shadow-[0_18px_55px_-40px_rgba(15,23,42,0.8)] dark:border-slate-700 dark:bg-slate-900/70 md:p-8"
    >
      <div className="pointer-events-none absolute -right-14 -top-16 h-44 w-44 rounded-full bg-cyan-300/35 blur-3xl dark:bg-cyan-500/25" />
      <div className="pointer-events-none absolute -left-12 bottom-0 h-40 w-40 rounded-full bg-emerald-300/25 blur-3xl dark:bg-emerald-500/20" />

      <div className="relative">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-2xl font-semibold text-slate-900 dark:text-white">
              Add New Transaction
            </h2>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
              Enter details once and keep your ledger synced everywhere.
            </p>
          </div>
          <span className="inline-flex items-center gap-2 self-start rounded-full border border-cyan-200 bg-cyan-50 px-3 py-1 text-xs font-semibold uppercase tracking-[0.14em] text-cyan-700 dark:border-cyan-800 dark:bg-cyan-950/60 dark:text-cyan-300">
            <FaMagic />
            AI Category Assist
          </span>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2">
          <div className="md:col-span-2">
            <label className="mb-2 block text-xs font-semibold uppercase tracking-[0.12em] text-slate-500 dark:text-slate-400">
              Description
            </label>
            <input
              type="text"
              value={formData.description}
              onChange={(e) =>
                setFormData({ ...formData, description: e.target.value })
              }
              onBlur={handleDescriptionBlur}
              className="w-full rounded-xl border border-slate-300 bg-white/70 px-4 py-3 text-slate-900 outline-none transition focus:border-cyan-500 focus:ring-4 focus:ring-cyan-100 dark:border-slate-600 dark:bg-slate-800 dark:text-white dark:focus:border-cyan-400 dark:focus:ring-cyan-900/40"
              placeholder="e.g., Uber ride to office"
            />
            {isCategorizing ? (
              <p className="mt-2 inline-flex items-center gap-2 text-xs font-medium text-cyan-600 dark:text-cyan-300">
                <FaMagic className="animate-pulse" />
                AI analyzing description...
              </p>
            ) : null}
          </div>

          <div>
            <label className="mb-2 block text-xs font-semibold uppercase tracking-[0.12em] text-slate-500 dark:text-slate-400">
              Amount
            </label>
            <input
              type="number"
              value={formData.amount}
              onChange={(e) =>
                setFormData({ ...formData, amount: e.target.value })
              }
              className="w-full rounded-xl border border-slate-300 bg-white/70 px-4 py-3 text-slate-900 outline-none transition focus:border-cyan-500 focus:ring-4 focus:ring-cyan-100 dark:border-slate-600 dark:bg-slate-800 dark:text-white dark:focus:border-cyan-400 dark:focus:ring-cyan-900/40"
              placeholder="0.00"
              step="0.01"
            />
          </div>

          <div>
            <label className="mb-2 block text-xs font-semibold uppercase tracking-[0.12em] text-slate-500 dark:text-slate-400">
              Type
            </label>
            <div className="grid grid-cols-2 gap-2 rounded-xl bg-slate-100 p-1 dark:bg-slate-800">
              <button
                type="button"
                onClick={() =>
                  setFormData({
                    ...formData,
                    type: "expense",
                    category: "",
                  })
                }
                className={`rounded-lg px-3 py-2 text-sm font-medium transition ${
                  formData.type === "expense"
                    ? "bg-white text-rose-600 shadow-sm dark:bg-slate-700 dark:text-rose-300"
                    : "text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white"
                }`}
              >
                Expense
              </button>
              <button
                type="button"
                onClick={() =>
                  setFormData({
                    ...formData,
                    type: "income",
                    category: "",
                  })
                }
                className={`rounded-lg px-3 py-2 text-sm font-medium transition ${
                  formData.type === "income"
                    ? "bg-white text-emerald-600 shadow-sm dark:bg-slate-700 dark:text-emerald-300"
                    : "text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white"
                }`}
              >
                Income
              </button>
            </div>
          </div>

          <div>
            <label className="mb-2 block text-xs font-semibold uppercase tracking-[0.12em] text-slate-500 dark:text-slate-400">
              Category
            </label>
            <select
              value={formData.category}
              onChange={(e) =>
                setFormData({ ...formData, category: e.target.value })
              }
              className="w-full rounded-xl border border-slate-300 bg-white/70 px-4 py-3 text-slate-900 outline-none transition focus:border-cyan-500 focus:ring-4 focus:ring-cyan-100 dark:border-slate-600 dark:bg-slate-800 dark:text-white dark:focus:border-cyan-400 dark:focus:ring-cyan-900/40"
            >
              <option value="">Select category</option>
              {categories[formData.type].map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="mb-2 block text-xs font-semibold uppercase tracking-[0.12em] text-slate-500 dark:text-slate-400">
              Date
            </label>
            <input
              type="date"
              value={formData.date}
              onChange={(e) =>
                setFormData({ ...formData, date: e.target.value })
              }
              className="w-full rounded-xl border border-slate-300 bg-white/70 px-4 py-3 text-slate-900 outline-none transition focus:border-cyan-500 focus:ring-4 focus:ring-cyan-100 dark:border-slate-600 dark:bg-slate-800 dark:text-white dark:focus:border-cyan-400 dark:focus:ring-cyan-900/40"
            />
          </div>

          <div className="md:col-span-2">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Tip: leave category empty after entering description and AI can
                suggest one automatically.
              </p>
              <button
                type="submit"
                disabled={isSubmitting}
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-slate-900 px-6 py-3 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:bg-slate-800 dark:bg-cyan-500 dark:text-slate-900 dark:hover:bg-cyan-400"
              >
                <FaPlusCircle />
                {isSubmitting ? "Saving..." : "Add Transaction"}
                <FaArrowRight className="text-xs" />
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-5 rounded-2xl border border-slate-200 bg-slate-50/80 p-3 text-xs text-slate-500 dark:border-slate-700 dark:bg-slate-800/60 dark:text-slate-300">
        Entries are saved to your app database and available across the project.
      </div>
    </form>
  );
}
