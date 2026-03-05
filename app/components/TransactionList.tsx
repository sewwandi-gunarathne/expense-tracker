import { useState } from "react";
import { FaEdit, FaTrash, FaSearch } from "react-icons/fa";
import toast from "react-hot-toast";
import { Transaction } from "../utils/storage";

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

  const formatCurrency = (amount: number): string => {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
      signDisplay: "never",
    }).format(amount);
  };

  const handleInputChange = (field: keyof EditForm, value: string | number) => {
    if (editForm) {
      setEditForm({ ...editForm, [field]: value });
    }
  };

  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6">
      <div className="flex flex-col md:flex-row gap-4 mb-6">
        <div className="flex-1 relative">
          <FaSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            placeholder="Search transactions..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:border-gray-600"
          />
        </div>
        <select
          value={filterType}
          onChange={(e) =>
            setFilterType(e.target.value as "all" | "income" | "expense")
          }
          className="px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:border-gray-600"
        >
          <option value="all">All</option>
          <option value="income">Income</option>
          <option value="expense">Expense</option>
        </select>
      </div>

      {filteredTransactions.length === 0 ? (
        <div className="rounded-lg border border-dashed border-gray-300 dark:border-gray-600 p-8 text-center">
          <p className="text-lg font-semibold mb-2">No matching transactions</p>
          <p className="text-sm text-gray-500 dark:text-gray-400">
            Try a different search term or filter.
          </p>
        </div>
      ) : null}

      <div className="hidden md:block overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b dark:border-gray-700">
              <th className="text-left py-3">Date</th>
              <th className="text-left py-3">Description</th>
              <th className="text-left py-3">Category</th>
              <th className="text-right py-3">Amount</th>
              <th className="text-center py-3">Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredTransactions.map((transaction) => (
              <tr
                key={transaction.id}
                className="border-b dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700"
              >
                {editingId === transaction.id && editForm ? (
                  <>
                    <td className="py-3">
                      <input
                        type="date"
                        value={editForm.date}
                        onChange={(e) =>
                          handleInputChange("date", e.target.value)
                        }
                        className="w-full px-2 py-1 border rounded dark:bg-gray-700 dark:border-gray-600"
                      />
                    </td>
                    <td className="py-3">
                      <input
                        type="text"
                        value={editForm.description}
                        onChange={(e) =>
                          handleInputChange("description", e.target.value)
                        }
                        className="w-full px-2 py-1 border rounded dark:bg-gray-700 dark:border-gray-600"
                      />
                    </td>
                    <td className="py-3">
                      <input
                        type="text"
                        value={editForm.category}
                        onChange={(e) =>
                          handleInputChange("category", e.target.value)
                        }
                        className="w-full px-2 py-1 border rounded dark:bg-gray-700 dark:border-gray-600"
                      />
                    </td>
                    <td className="py-3">
                      <input
                        type="number"
                        value={editForm.amount}
                        onChange={(e) =>
                          handleInputChange(
                            "amount",
                            parseFloat(e.target.value),
                          )
                        }
                        className="w-full px-2 py-1 border rounded text-right dark:bg-gray-700 dark:border-gray-600"
                      />
                    </td>
                    <td className="py-3 text-center">
                      <button
                        onClick={handleSaveEdit}
                        className="text-green-600 hover:text-green-800 mr-2"
                      >
                        Save
                      </button>
                      <button
                        onClick={handleCancelEdit}
                        className="text-gray-600 hover:text-gray-800"
                      >
                        Cancel
                      </button>
                    </td>
                  </>
                ) : (
                  <>
                    <td className="py-3">
                      {new Date(transaction.date).toLocaleDateString()}
                    </td>
                    <td className="py-3">{transaction.description}</td>
                    <td className="py-3">
                      <span className="px-2 py-1 bg-gray-100 dark:bg-gray-700 rounded-full text-sm">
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
                        className="text-blue-600 hover:text-blue-800 mr-3"
                      >
                        <FaEdit className="inline" />
                      </button>
                      <button
                        onClick={() => onDelete(transaction.id)}
                        className="text-red-600 hover:text-red-800"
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

      <div className="md:hidden space-y-3">
        {filteredTransactions.map((transaction) => (
          <div
            key={transaction.id}
            className="rounded-lg border border-gray-200 dark:border-gray-700 p-4"
          >
            <div className="flex justify-between items-start gap-3">
              <div>
                <p className="font-semibold">{transaction.description}</p>
                <p className="text-xs text-gray-500 mt-1">
                  {new Date(transaction.date).toLocaleDateString()} •{" "}
                  {transaction.category}
                </p>
              </div>
              <p
                className={`font-semibold ${
                  transaction.type === "income" ? "text-green-600" : "text-red-600"
                }`}
              >
                {transaction.type === "income" ? "+" : "-"}
                {formatCurrency(transaction.amount)}
              </p>
            </div>

            <div className="flex justify-end gap-3 mt-3">
              <button
                onClick={() => handleEdit(transaction)}
                className="px-3 py-1 text-blue-600 border border-blue-200 rounded-md"
              >
                Edit
              </button>
              <button
                onClick={() => onDelete(transaction.id)}
                className="px-3 py-1 text-red-600 border border-red-200 rounded-md"
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
