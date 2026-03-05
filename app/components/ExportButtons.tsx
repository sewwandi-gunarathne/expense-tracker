import { exportToCSV, exportToPDF } from "../utils/exportHelpers";
import { FaFileCsv, FaFilePdf } from "react-icons/fa";
import { Transaction } from "../utils/storage";

interface ExportButtonsProps {
  transactions: Transaction[];
}

export default function ExportButtons({ transactions }: ExportButtonsProps) {
  const hasTransactions = transactions.length > 0;

  return (
    <div className="flex gap-4 mb-8">
      <button
        disabled={!hasTransactions}
        onClick={() => exportToCSV(transactions)}
        className="flex items-center px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
      >
        <FaFileCsv className="mr-2" /> Export CSV
      </button>
      <button
        disabled={!hasTransactions}
        onClick={() => exportToPDF(transactions)}
        className="flex items-center px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
      >
        <FaFilePdf className="mr-2" /> Export PDF
      </button>
    </div>
  );
}
