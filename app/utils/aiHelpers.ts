import { Transaction } from "./storage";
import { formatCurrency } from "./currency";

// Simulated AI functions (replace with real API calls later)

export const categorizeTransaction = async (
  description: string,
): Promise<string> => {
  // Simulate API delay
  await new Promise((resolve) => setTimeout(resolve, 1000));

  // Simple keyword-based categorization (mock AI)
  const keywords: Record<string, string[]> = {
    "Food & Dining": [
      "pizza",
      "restaurant",
      "lunch",
      "dinner",
      "food",
      "uber eats",
      "doordash",
    ],
    Transportation: ["uber", "lyft", "taxi", "gas", "fuel", "metro", "bus"],
    Shopping: ["amazon", "walmart", "target", "shopping", "clothes"],
    Entertainment: ["netflix", "spotify", "movie", "concert", "game"],
    "Bills & Utilities": ["electricity", "water", "internet", "phone", "rent"],
    Healthcare: ["doctor", "hospital", "pharmacy", "medicine"],
    Education: ["course", "book", "tuition", "school"],
  };

  const lowerDesc = description.toLowerCase();

  for (const [category, words] of Object.entries(keywords)) {
    if (words.some((word) => lowerDesc.includes(word))) {
      return category;
    }
  }

  return "Other";
};

export const generateInsights = async (
  transactions: Transaction[],
): Promise<string[]> => {
  await new Promise((resolve) => setTimeout(resolve, 1500));

  const insights: string[] = [];
  const expenses = transactions.filter((t) => t.type === "expense");

  if (expenses.length === 0) {
    return [
      "No expenses to analyze yet. Add some transactions to get insights!",
    ];
  }

  // Calculate total spending by category
  const categoryTotals: Record<string, number> = expenses.reduce(
    (acc, t) => {
      acc[t.category] = (acc[t.category] || 0) + t.amount;
      return acc;
    },
    {} as Record<string, number>,
  );

  // Find highest spending category
  const topCategory = Object.entries(categoryTotals).reduce((a, b) =>
    a[1] > b[1] ? a : b,
  );
  insights.push(
    `Your highest spending category is ${topCategory[0]} at ${formatCurrency(topCategory[1])}`,
  );

  // Calculate average transaction
  const avgTransaction =
    expenses.reduce((sum, t) => sum + t.amount, 0) / expenses.length;
  insights.push(
    `Your average expense is ${formatCurrency(avgTransaction)} per transaction`,
  );

  // Check for unusual spending
  const largeTransactions = expenses.filter(
    (t) => t.amount > avgTransaction * 2,
  );
  if (largeTransactions.length > 0) {
    insights.push(
      `You had ${largeTransactions.length} unusually large transactions this month`,
    );
  }

  // Add saving tip
  if (categoryTotals["Food & Dining"] > 500) {
    insights.push("Tip: Consider meal prepping to reduce food expenses");
  }

  return insights;
};

export const predictNextMonth = async (
  transactions: Transaction[],
): Promise<Record<string, number | string>> => {
  await new Promise((resolve) => setTimeout(resolve, 1000));

  const predictions: Record<string, number | string> = {};
  const expenses = transactions.filter((t) => t.type === "expense");

  if (expenses.length === 0) {
    return { Total: "Add transactions to see predictions" };
  }

  // Group by category and calculate average
  const categoryTotals: Record<string, { total: number; count: number }> =
    expenses.reduce(
      (acc, t) => {
        if (!acc[t.category]) {
          acc[t.category] = { total: 0, count: 0 };
        }
        acc[t.category].total += t.amount;
        acc[t.category].count++;
        return acc;
      },
      {} as Record<string, { total: number; count: number }>,
    );

  // Predict next month (simple average + small random variation)
  for (const [category, data] of Object.entries(categoryTotals)) {
    const avg = data.total / data.count;
    // Add 10% variation for realism
    const variation = (Math.random() * 0.2 - 0.1) * avg;
    predictions[category] = Math.max(0, avg + variation);
  }

  // Add total prediction - FIXED: Filter only numeric values
  const numericValues = Object.values(predictions).filter(
    (val): val is number => typeof val === "number",
  );

  const total = numericValues.reduce((sum, val) => sum + val, 0);
  predictions["Total"] = total;

  return predictions;
};
