import Papa from "papaparse";
import jsPDF from "jspdf";
import { Transaction } from "./storage";
import { formatCurrency } from "./currency";

export const exportToCSV = (transactions: Transaction[]): void => {
  const csvData = transactions.map((t) => ({
    Date: new Date(t.date).toLocaleDateString(),
    Description: t.description,
    Category: t.category,
    Type: t.type,
    Amount: t.amount,
  }));

  const csv = Papa.unparse(csvData);
  const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
  const link = document.createElement("a");
  const url = URL.createObjectURL(blob);

  link.setAttribute("href", url);
  link.setAttribute("download", "transactions.csv");
  link.style.visibility = "hidden";

  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
};

export const exportToPDF = (transactions: Transaction[]): void => {
  const doc = new jsPDF();

  doc.setFontSize(18);
  doc.text("Expense Report", 14, 22);

  doc.setFontSize(11);
  doc.setTextColor(100);
  doc.text(`Generated: ${new Date().toLocaleDateString()}`, 14, 30);

  doc.setFontSize(11);
  let y = 40;
  const pageHeight = doc.internal.pageSize.getHeight();

  transactions.forEach((t, index) => {
    if (y > pageHeight - 20) {
      doc.addPage();
      y = 20;
    }

    const line = `${index + 1}. ${new Date(t.date).toLocaleDateString()} | ${
      t.type
    } | ${t.category} | ${t.description} | ${formatCurrency(t.amount)}`;
    doc.text(line, 14, y);
    y += 7;
  });

  const totalIncome = transactions
    .filter((t) => t.type === "income")
    .reduce((sum, t) => sum + t.amount, 0);

  const totalExpense = transactions
    .filter((t) => t.type === "expense")
    .reduce((sum, t) => sum + t.amount, 0);

  if (y > pageHeight - 30) {
    doc.addPage();
    y = 20;
  }

  doc.setFontSize(10);
  doc.text(`Total Income: ${formatCurrency(totalIncome)}`, 14, y + 2);
  doc.text(`Total Expense: ${formatCurrency(totalExpense)}`, 14, y + 8);
  doc.text(`Net Balance: ${formatCurrency(totalIncome - totalExpense)}`, 14, y + 14);

  doc.save("expense-report.pdf");
};
