import { useState } from "react";
import { FaEdit, FaTrash, FaSearch } from "react-icons/fa";
import toast from "react-hot-toast";
import { Transaction } from "../utils/storage";
import { formatCurrency } from "../utils/currency";

interface TransactionListProps {
  transactions: Transaction[];
  onDelete: (id: string) => void;
  onEdit: (transaction: Transaction) => void;
}

type EditForm = Transaction;

export default function TransactionList({
  transactions,
  onDelete,
  onEdit,
}: TransactionListProps) {
  const [searchTerm, setSearchTerm] = useState("");
  const [filterType, setFilterType] = useState<"all" | "income" | "expense">(
    "all",
  );
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editForm, setEditForm] = useState<EditForm | null>(null);

  const filteredTransactions = transactions.filter((t) => {
    const matchesSearch =
      t.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
      t.category.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesType = filterType === "all" || t.type === filterType;
    return matchesSearch && matchesType;
  });

  const handleEdit = (transaction: Transaction) => {
    setEditingId(transaction.id);
    setEditForm(transaction);
  };

  const handleSaveEdit = () => {
    if (editForm) {
      onEdit(editForm);
      setEditingId(null);
      setEditForm(null);
      toast.success("Transaction updated!");
    }
  };

  const handleCancelEdit = () => {
    setEditingId(null);
    setEditForm(null);
  };

  const handleInputChange = (field: keyof EditForm, value: string | number) => {
    if (editForm) {
      setEditForm({ ...editForm, [field]: value });
    }
  };

  return (
    <div className="rounded-3xl border border-slate-200/80 bg-white/90 p-5 shadow-[0_18px_55px_-40px_rgba(15,23,42,0.85)] dark:border-slate-700 dark:bg-slate-900/70 md:p-6">
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <h2 className="text-xl font-semibold text-slate-900 dark:text-white">
          Search and Manage Entries
        </h2>
        <p className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-xs font-medium text-slate-600 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300">
          Showing {filteredTransactions.length} of {transactions.length}
        </p>
      </div>

      <div className="mb-6 flex flex-col gap-4 md:flex-row">
        <div className="relative flex-1">
          <FaSearch className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            placeholder="Search transactions..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full rounded-xl border border-slate-300 bg-white/70 py-3 pl-10 pr-4 text-slate-900 outline-none transition focus:border-cyan-500 focus:ring-4 focus:ring-cyan-100 dark:border-slate-600 dark:bg-slate-800 dark:text-white dark:focus:border-cyan-400 dark:focus:ring-cyan-900/40"
          />
        </div>
        <div className="grid grid-cols-3 gap-2 rounded-xl bg-slate-100 p-1 dark:bg-slate-800 md:w-[290px]">
          {(["all", "income", "expense"] as const).map((type) => (
            <button
              key={type}
              onClick={() => setFilterType(type)}
              className={`rounded-lg px-3 py-2 text-sm font-medium capitalize transition ${
                filterType === type
                  ? "bg-white text-slate-900 shadow-sm dark:bg-slate-700 dark:text-white"
                  : "text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white"
              }`}
            >
              {type}
            </button>
          ))}
        </div>
      </div>

      {filteredTransactions.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-slate-300 p-10 text-center dark:border-slate-600">
          <p className="mb-2 text-lg font-semibold text-slate-900 dark:text-white">
            No matching transactions
          </p>
          <p className="text-sm text-slate-500 dark:text-slate-400">
            Try a different search term or filter.
          </p>
        </div>
      ) : null}

      <div className="hidden overflow-x-auto md:block">
        <table className="w-full min-w-[760px]">
          <thead>
            <tr className="border-b border-slate-200 dark:border-slate-700">
              <th className="py-3 text-left text-xs font-semibold uppercase tracking-[0.1em] text-slate-500 dark:text-slate-400">
                Date
              </th>
              <th className="py-3 text-left text-xs font-semibold uppercase tracking-[0.1em] text-slate-500 dark:text-slate-400">
                Description
              </th>
              <th className="py-3 text-left text-xs font-semibold uppercase tracking-[0.1em] text-slate-500 dark:text-slate-400">
                Category
              </th>
              <th className="py-3 text-right text-xs font-semibold uppercase tracking-[0.1em] text-slate-500 dark:text-slate-400">
                Amount
              </th>
              <th className="py-3 text-center text-xs font-semibold uppercase tracking-[0.1em] text-slate-500 dark:text-slate-400">
                Actions
              </th>
            </tr>
          </thead>
          <tbody>
            {filteredTransactions.map((transaction) => (
              <tr
                key={transaction.id}
                className="border-b border-slate-100 transition hover:bg-slate-50/90 dark:border-slate-800 dark:hover:bg-slate-800/55"
              >
                {editingId === transaction.id && editForm ? (
                  <>
                    <td className="py-3 pr-2">
                      <input
                        type="date"
                        value={editForm.date}
                        onChange={(e) =>
                          handleInputChange("date", e.target.value)
                        }
                        className="w-full rounded-lg border border-slate-300 bg-white px-2 py-1.5 text-sm outline-none focus:border-cyan-500 dark:border-slate-600 dark:bg-slate-800 dark:text-white"
                      />
                    </td>
                    <td className="py-3 pr-2">
                      <input
                        type="text"
                        value={editForm.description}
                        onChange={(e) =>
                          handleInputChange("description", e.target.value)
                        }
                        className="w-full rounded-lg border border-slate-300 bg-white px-2 py-1.5 text-sm outline-none focus:border-cyan-500 dark:border-slate-600 dark:bg-slate-800 dark:text-white"
                      />
                    </td>
                    <td className="py-3 pr-2">
                      <input
                        type="text"
                        value={editForm.category}
                        onChange={(e) =>
                          handleInputChange("category", e.target.value)
                        }
                        className="w-full rounded-lg border border-slate-300 bg-white px-2 py-1.5 text-sm outline-none focus:border-cyan-500 dark:border-slate-600 dark:bg-slate-800 dark:text-white"
                      />
                    </td>
                    <td className="py-3 pr-2">
                      <input
                        type="number"
                        value={editForm.amount}
                        onChange={(e) =>
                          handleInputChange(
                            "amount",
                            parseFloat(e.target.value),
                          )
                        }
                        className="w-full rounded-lg border border-slate-300 bg-white px-2 py-1.5 text-right text-sm outline-none focus:border-cyan-500 dark:border-slate-600 dark:bg-slate-800 dark:text-white"
                      />
                    </td>
                    <td className="py-3 text-center">
                      <button
                        onClick={handleSaveEdit}
                        className="mr-2 rounded-md bg-emerald-100 px-2 py-1 text-xs font-semibold text-emerald-700 transition hover:bg-emerald-200 dark:bg-emerald-900/30 dark:text-emerald-300"
                      >
                        Save
                      </button>
                      <button
                        onClick={handleCancelEdit}
                        className="rounded-md bg-slate-100 px-2 py-1 text-xs font-semibold text-slate-700 transition hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300"
                      >
                        Cancel
                      </button>
                    </td>
                  </>
                ) : (
                  <>
                    <td className="py-3 text-sm text-slate-600 dark:text-slate-300">
                      {new Date(transaction.date).toLocaleDateString()}
                    </td>
                    <td className="py-3 font-medium text-slate-900 dark:text-white">
                      {transaction.description}
                    </td>
                    <td className="py-3">
                      <span className="rounded-full border border-slate-200 bg-slate-100 px-3 py-1 text-xs font-medium text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200">
                        {transaction.category}
                      </span>
                    </td>
                    <td
                      className={`py-3 text-right font-semibold ${
                        transaction.type === "income"
                          ? "text-green-600"
                          : "text-red-600"
                      }`}
                    >
                      {transaction.type === "income" ? "+" : "-"}
                      {formatCurrency(transaction.amount)}
                    </td>
                    <td className="py-3 text-center">
                      <button
                        onClick={() => handleEdit(transaction)}
                        className="mr-2 rounded-md border border-cyan-200 bg-cyan-50 p-2 text-cyan-700 transition hover:bg-cyan-100 dark:border-cyan-900 dark:bg-cyan-900/30 dark:text-cyan-300"
                        aria-label="Edit transaction"
                      >
                        <FaEdit className="inline" />
                      </button>
                      <button
                        onClick={() => onDelete(transaction.id)}
                        className="rounded-md border border-rose-200 bg-rose-50 p-2 text-rose-700 transition hover:bg-rose-100 dark:border-rose-900 dark:bg-rose-900/30 dark:text-rose-300"
                        aria-label="Delete transaction"
                      >
                        <FaTrash className="inline" />
                      </button>
                    </td>
                  </>
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="space-y-3 md:hidden">
        {filteredTransactions.map((transaction) => (
          <div
            key={transaction.id}
            className="rounded-2xl border border-slate-200 bg-white/85 p-4 shadow-sm dark:border-slate-700 dark:bg-slate-900/70"
          >
            {editingId === transaction.id && editForm ? (
              <div className="space-y-3">
                <input
                  type="text"
                  value={editForm.description}
                  onChange={(e) => handleInputChange("description", e.target.value)}
                  className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm outline-none focus:border-cyan-500 dark:border-slate-600 dark:bg-slate-800 dark:text-white"
                />
                <div className="grid grid-cols-2 gap-3">
                  <input
                    type="number"
                    value={editForm.amount}
                    onChange={(e) =>
                      handleInputChange("amount", parseFloat(e.target.value))
                    }
                    className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm outline-none focus:border-cyan-500 dark:border-slate-600 dark:bg-slate-800 dark:text-white"
                  />
                  <input
                    type="date"
                    value={editForm.date}
                    onChange={(e) => handleInputChange("date", e.target.value)}
                    className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm outline-none focus:border-cyan-500 dark:border-slate-600 dark:bg-slate-800 dark:text-white"
                  />
                </div>
                <input
                  type="text"
                  value={editForm.category}
                  onChange={(e) => handleInputChange("category", e.target.value)}
                  className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm outline-none focus:border-cyan-500 dark:border-slate-600 dark:bg-slate-800 dark:text-white"
                />
                <div className="flex justify-end gap-2">
                  <button
                    onClick={handleSaveEdit}
                    className="rounded-md bg-emerald-600 px-3 py-1.5 text-sm font-medium text-white"
                  >
                    Save
                  </button>
                  <button
                    onClick={handleCancelEdit}
                    className="rounded-md border border-slate-300 px-3 py-1.5 text-sm font-medium text-slate-700 dark:border-slate-600 dark:text-slate-200"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            ) : (
              <>
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="font-semibold text-slate-900 dark:text-white">
                      {transaction.description}
                    </p>
                    <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                      {new Date(transaction.date).toLocaleDateString()} -{" "}
                      {transaction.category}
                    </p>
                  </div>
                  <p
                    className={`font-semibold ${
                      transaction.type === "income"
                        ? "text-emerald-600 dark:text-emerald-300"
                        : "text-rose-600 dark:text-rose-300"
                    }`}
                  >
                    {transaction.type === "income" ? "+" : "-"}
                    {formatCurrency(transaction.amount)}
                  </p>
                </div>

                <div className="mt-3 flex justify-end gap-2">
                  <button
                    onClick={() => handleEdit(transaction)}
                    className="rounded-md border border-cyan-200 bg-cyan-50 px-3 py-1 text-sm font-medium text-cyan-700 dark:border-cyan-900 dark:bg-cyan-900/30 dark:text-cyan-300"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => onDelete(transaction.id)}
                    className="rounded-md border border-rose-200 bg-rose-50 px-3 py-1 text-sm font-medium text-rose-700 dark:border-rose-900 dark:bg-rose-900/30 dark:text-rose-300"
                  >
                    Delete
                  </button>
                </div>
              </>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

