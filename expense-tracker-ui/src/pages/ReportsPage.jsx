import { useEffect } from "react";
import { useFinance } from "../context/FinanceContext";
import { formatCurrency } from "../utils/formatters";
import { exportMonthlyReport } from "../utils/exportMonthlyReport";

const ReportsPage = () => {
  const {
    totals,
    monthlyReport,
    fetchMonthlyReport,
    loading,
    error,
    categoryBreakdown,
  } = useFinance();

  const currentDate = new Date();
  const currentMonth = currentDate.getMonth() + 1;
  const currentYear = currentDate.getFullYear();

  useEffect(() => {
    fetchMonthlyReport(currentYear, currentMonth);
  }, []);

  const topCategory =
    categoryBreakdown && categoryBreakdown.length > 0
      ? [...categoryBreakdown].sort((a, b) => b.value - a.value)[0]?.name
      : null;

  const handleDownloadPDF = () => {
    exportMonthlyReport({
      month: currentMonth,
      year: currentYear,
      monthlyReport,
      totals,
      topCategory,
    });
  };

  return (
    <section className="page-grid">
      <div className="panel report-summary">
        <p className="eyebrow">Monthly report</p>
        <h2>Financial summary</h2>
        <p>
          Review your income, expenses, savings, and overall monthly financial
          health in one place.
        </p>

        {loading && <p className="info-text">Loading monthly report...</p>}
        {error && <p className="error-text">{error}</p>}

        <div className="report-metrics">
          <div>
            <span>Current balance</span>
            <strong>{formatCurrency(totals.balance)}</strong>
          </div>
          <div>
            <span>This month income</span>
            <strong>{formatCurrency(monthlyReport?.income || 0)}</strong>
          </div>
          <div>
            <span>This month expense</span>
            <strong>{formatCurrency(monthlyReport?.expense || 0)}</strong>
          </div>
          <div>
            <span>This month savings</span>
            <strong>{formatCurrency(monthlyReport?.savings || 0)}</strong>
          </div>
        </div>

        <div style={{ marginTop: "20px" }}>
          <p>
            <strong>Status:</strong>{" "}
            {monthlyReport?.financialStatus || "No report available"}
          </p>
          <p style={{ marginTop: "8px", color: "#475569" }}>
            {monthlyReport?.message ||
              "Monthly financial insight will appear here once transactions are available."}
          </p>
        </div>
      </div>

      <div className="panel recommendations-panel">
        <p className="eyebrow">Export report</p>
        <h3>Download your monthly summary</h3>
        <p>
          Save your report as a PDF with income, expenses, savings, and key
          financial insights.
        </p>

        <button className="primary-btn" onClick={handleDownloadPDF}>
          Download PDF Report
        </button>
      </div>
    </section>
  );
};

export default ReportsPage;