import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";

const formatCurrency = (value) => {
  return `₹${Number(value || 0).toLocaleString("en-IN")}`;
};

export const exportMonthlyReport = ({
  month,
  year,
  monthlyReport,
  totals,
  topCategory,
}) => {
  const doc = new jsPDF();

  doc.setFont("helvetica", "bold");
  doc.setFontSize(20);
  doc.text("Monthly Financial Report", 14, 20);

  doc.setFont("helvetica", "normal");
  doc.setFontSize(11);
  doc.text(`Month: ${month}/${year}`, 14, 30);
  doc.text(`Generated on: ${new Date().toLocaleDateString("en-IN")}`, 14, 37);

  autoTable(doc, {
    startY: 48,
    head: [["Metric", "Value"]],
    body: [
      ["Current Balance", formatCurrency(totals?.balance)],
      ["Monthly Income", formatCurrency(monthlyReport?.income)],
      ["Monthly Expense", formatCurrency(monthlyReport?.expense)],
      ["Monthly Savings", formatCurrency(monthlyReport?.savings)],
      ["Financial Status", monthlyReport?.financialStatus || "N/A"],
      ["Top Spending Category", topCategory || "N/A"],
    ],
    styles: {
      fontSize: 11,
      cellPadding: 4,
    },
    headStyles: {
      fillColor: [99, 102, 241],
    },
  });

  const finalY = doc.lastAutoTable.finalY || 100;

  doc.setFont("helvetica", "bold");
  doc.setFontSize(13);
  doc.text("Summary", 14, finalY + 15);

  doc.setFont("helvetica", "normal");
  doc.setFontSize(11);
  doc.text(
    monthlyReport?.message ||
      "No financial summary available for this month.",
    14,
    finalY + 24,
    { maxWidth: 180 }
  );

  doc.save(`monthly-report-${month}-${year}.pdf`);
};