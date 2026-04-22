import StatCard from "../components/StatCard";
import OverviewChart from "../components/OverviewChart";
import CategoryChart from "../components/CategoryChart";
import TransactionList from "../components/TransactionList";
import BudgetProgress from "../components/BudgetProgress";
import { useFinance } from "../context/FinanceContext";

const DashboardPage = () => {
  const { totals, transactions, loading, error } = useFinance();

  return (
    <section className="dashboard-page">
      <div className="hero-card">
        <div>
          <p className="eyebrow">Overview</p>
          <h1>Track every rupee with clarity.</h1>
          <p>
            Monitor income, expenses, savings, and spending patterns in a clean
            and mobile-friendly dashboard.
          </p>
        </div>

        <div className="hero-badges">
          <span>Track Your Expenses</span>
          <span>Monthly insights</span>
          <span>Report Generation ready</span>
        </div>
      </div>

      {loading && <p className="info-text">Loading dashboard...</p>}
      {error && <p className="error-text">{error}</p>}

      <div className="stats-grid">
        <StatCard
          title="Total Balance"
          amount={totals.balance}
          subtitle="Available now"
          accent="purple"
        />
        <StatCard
          title="Income"
          amount={totals.income}
          subtitle="Money received"
          accent="green"
        />
        <StatCard
          title="Expenses"
          amount={totals.expense}
          subtitle="Money spent"
          accent="orange"
        />
      </div>

      <div className="dashboard-grid">
        <OverviewChart />
        <CategoryChart />
        <TransactionList transactions={transactions.slice(0, 5)} />
        <BudgetProgress />
      </div>
    </section>
  );
};

export default DashboardPage;