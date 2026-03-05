import { useState, useEffect } from "react";
import { generateInsights, predictNextMonth } from "../utils/aiHelpers";
import { FaRobot, FaLightbulb, FaChartLine } from "react-icons/fa";
import { Transaction } from "../utils/storage";
import { formatCurrency } from "../utils/currency";

interface AIInsightsProps {
  transactions: Transaction[];
}

interface Predictions {
  [key: string]: number | string;
}

export default function AIInsights({ transactions }: AIInsightsProps) {
  const [insights, setInsights] = useState<string[]>([]);
  const [predictions, setPredictions] = useState<Predictions>({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadAIInsights = async () => {
      setLoading(true);
      try {
        const [newInsights, newPredictions] = await Promise.all([
          generateInsights(transactions),
          predictNextMonth(transactions),
        ]);
        setInsights(newInsights);
        setPredictions(newPredictions);
      } catch (error) {
        console.error("Failed to load AI insights:", error);
      } finally {
        setLoading(false);
      }
    };

    if (transactions.length > 0) {
      loadAIInsights();
    } else {
      setLoading(false);
    }
  }, [transactions]);

  if (loading) {
    return (
      <div className="rounded-3xl border border-cyan-200/80 bg-cyan-50/80 p-6 dark:border-cyan-900 dark:bg-cyan-950/30">
        <div className="flex items-center justify-center gap-3 text-cyan-700 dark:text-cyan-300">
          <FaRobot className="animate-pulse text-3xl" />
          <p className="text-sm font-medium md:text-base">
            AI is analyzing your spending patterns...
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="grid gap-5 lg:grid-cols-[1.2fr_0.8fr]">
      <section className="rounded-3xl border border-slate-200/80 bg-white/90 p-6 shadow-[0_18px_55px_-40px_rgba(15,23,42,0.8)] dark:border-slate-700 dark:bg-slate-900/70">
        <h2 className="mb-2 flex items-center gap-2 text-xl font-semibold text-slate-900 dark:text-white">
          <FaLightbulb className="text-amber-500" />
          Smart Insights
        </h2>
        <p className="mb-4 text-sm text-slate-500 dark:text-slate-400">
          Behavior patterns inferred from your latest transaction history.
        </p>
        <ul className="space-y-3">
          {insights.length > 0 ? (
            insights.map((insight, index) => (
              <li
                key={index}
                className="rounded-xl border border-slate-200 bg-slate-50/80 p-3 text-sm text-slate-700 dark:border-slate-700 dark:bg-slate-800/70 dark:text-slate-200"
              >
                <p className="flex items-start gap-2">
                  <span className="mt-1 block h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-500" />
                  {insight}
                </p>
              </li>
            ))
          ) : (
            <li className="rounded-xl border border-dashed border-slate-300 p-4 text-sm text-slate-500 dark:border-slate-600 dark:text-slate-300">
              No insights available yet. Add more transactions to unlock
              personalized findings.
            </li>
          )}
        </ul>
      </section>

      <section className="rounded-3xl border border-slate-200/80 bg-white/90 p-6 shadow-[0_18px_55px_-40px_rgba(15,23,42,0.8)] dark:border-slate-700 dark:bg-slate-900/70">
        <h2 className="mb-2 flex items-center gap-2 text-xl font-semibold text-slate-900 dark:text-white">
          <FaChartLine className="text-cyan-600 dark:text-cyan-300" />
          Next Month Forecast
        </h2>
        <p className="mb-4 text-sm text-slate-500 dark:text-slate-400">
          Estimated amounts by category based on recurring trends.
        </p>
        <div className="space-y-2">
          {Object.keys(predictions).length > 0 ? (
            Object.entries(predictions).map(([category, amount]) => (
              <div
                key={category}
                className="flex items-center justify-between rounded-xl border border-slate-200 bg-slate-50/80 px-3 py-2 dark:border-slate-700 dark:bg-slate-800/70"
              >
                <span className="text-sm text-slate-700 dark:text-slate-200">
                  {category}
                </span>
                <span className="text-sm font-semibold text-slate-900 dark:text-white">
                  {typeof amount === "number"
                    ? formatCurrency(amount)
                    : String(amount)}
                </span>
              </div>
            ))
          ) : (
            <div className="rounded-xl border border-dashed border-slate-300 p-4 text-sm text-slate-500 dark:border-slate-600 dark:text-slate-300">
              No predictions yet.
            </div>
          )}
        </div>
      </section>

      <div className="rounded-2xl border border-cyan-200 bg-cyan-50/75 p-3 text-center text-xs font-medium text-cyan-800 dark:border-cyan-900 dark:bg-cyan-900/30 dark:text-cyan-200 lg:col-span-2">
        <p className="inline-flex items-center gap-2">
          <FaRobot />
          Insight engine refreshes automatically as your transactions update.
        </p>
      </div>
    </div>
  );
}

