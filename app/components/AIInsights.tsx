import { useState, useEffect } from "react";
import { generateInsights, predictNextMonth } from "../utils/aiHelpers";
import { FaRobot, FaLightbulb, FaChartLine } from "react-icons/fa";
import { Transaction } from "../utils/storage";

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
      <div className="bg-gradient-to-r from-blue-500 to-purple-600 rounded-xl shadow-lg p-6 mb-8 text-white">
        <div className="flex items-center justify-center">
          <FaRobot className="animate-pulse text-3xl mr-3" />
          <p>AI is analyzing your spending patterns...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-gradient-to-r from-blue-500 to-purple-600 rounded-xl shadow-lg p-6 mb-8 text-white">
      <h2 className="text-xl font-semibold mb-4 flex items-center">
        <FaRobot className="mr-2" /> AI-Powered Insights
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <h3 className="font-medium mb-2 flex items-center">
            <FaLightbulb className="mr-2" /> Smart Insights
          </h3>
          <ul className="space-y-2">
            {insights.length > 0 ? (
              insights.map((insight, index) => (
                <li key={index} className="flex items-start">
                  <span className="mr-2">&bull;</span>
                  <span>{insight}</span>
                </li>
              ))
            ) : (
              <li className="flex items-start">
                <span className="mr-2">&bull;</span>
                <span>No insights available yet. Add some transactions!</span>
              </li>
            )}
          </ul>
        </div>

        <div>
          <h3 className="font-medium mb-2 flex items-center">
            <FaChartLine className="mr-2" /> Next Month Predictions
          </h3>
          <div className="space-y-2">
            {Object.keys(predictions).length > 0 ? (
              Object.entries(predictions).map(([category, amount]) => (
                <div
                  key={category}
                  className="flex justify-between items-center"
                >
                  <span>{category}:</span>
                  <span className="font-semibold">
                    {typeof amount === "number"
                      ? `$${amount.toFixed(2)}`
                      : String(amount)}
                  </span>
                </div>
              ))
            ) : (
              <div className="flex justify-between items-center">
                <span>No predictions yet</span>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

