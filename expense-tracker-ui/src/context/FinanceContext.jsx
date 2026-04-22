import { createContext, useContext, useEffect, useMemo, useState } from "react";
import API from "../api/axios";
import { useAuth } from "./AuthContext";

const FinanceContext = createContext(null);

export const FinanceProvider = ({ children }) => {
  const { user } = useAuth();

  const [transactions, setTransactions] = useState([]);
  const [totals, setTotals] = useState({
    income: 0,
    expense: 0,
    balance: 0,
  });
  const [monthlyReport, setMonthlyReport] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const fetchTransactions = async () => {
    try {
      setLoading(true);
      setError("");

      const { data } = await API.get("/transactions");
      setTransactions(data.data || []);
    } catch (err) {
      setError(err.response?.data?.message || "Failed to fetch transactions");
    } finally {
      setLoading(false);
    }
  };

  const fetchDashboardSummary = async () => {
    try {
      const { data } = await API.get("/dashboard/summary");
      setTotals({
        income: data.data.totalIncome || 0,
        expense: data.data.totalExpense || 0,
        balance: data.data.balance || 0,
      });
    } catch (err) {
      console.error("Dashboard summary error:", err);
    }
  };

  const fetchMonthlyReport = async (year, month) => {
    try {
      const { data } = await API.get(
        `/reports/monthly?year=${year}&month=${month}`
      );
      setMonthlyReport(data.data);
      return data.data;
    } catch (err) {
      console.error("Monthly report error:", err);
      return null;
    }
  };

  const addTransaction = async (transaction) => {
    try {
      setLoading(true);
      setError("");

      const { data } = await API.post("/transactions", transaction);
      setTransactions((prev) => [data.data, ...prev]);

      await fetchDashboardSummary();

      const currentDate = new Date();
      await fetchMonthlyReport(
        currentDate.getFullYear(),
        currentDate.getMonth() + 1
      );

      return { success: true, data: data.data };
    } catch (err) {
      const message =
        err.response?.data?.message || "Failed to add transaction";
      setError(message);
      return { success: false, message };
    } finally {
      setLoading(false);
    }
  };

  const updateTransaction = async (id, updatedData) => {
    try {
      setLoading(true);
      setError("");

      const { data } = await API.put(`/transactions/${id}`, updatedData);

      setTransactions((prev) =>
        prev.map((item) => (item._id === id ? data.data : item))
      );

      await fetchDashboardSummary();

      const currentDate = new Date();
      await fetchMonthlyReport(
        currentDate.getFullYear(),
        currentDate.getMonth() + 1
      );

      return { success: true, data: data.data };
    } catch (err) {
      const message =
        err.response?.data?.message || "Failed to update transaction";
      setError(message);
      return { success: false, message };
    } finally {
      setLoading(false);
    }
  };

  const deleteTransaction = async (id) => {
    try {
      setLoading(true);
      setError("");

      await API.delete(`/transactions/${id}`);
      setTransactions((prev) => prev.filter((item) => item._id !== id));

      await fetchDashboardSummary();

      const currentDate = new Date();
      await fetchMonthlyReport(
        currentDate.getFullYear(),
        currentDate.getMonth() + 1
      );

      return { success: true };
    } catch (err) {
      const message =
        err.response?.data?.message || "Failed to delete transaction";
      setError(message);
      return { success: false, message };
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (user) {
      fetchTransactions();
      fetchDashboardSummary();

      const currentDate = new Date();
      fetchMonthlyReport(currentDate.getFullYear(), currentDate.getMonth() + 1);
    } else {
      setTransactions([]);
      setTotals({
        income: 0,
        expense: 0,
        balance: 0,
      });
      setMonthlyReport(null);
    }
  }, [user]);

  const categoryBreakdown = useMemo(() => {
    const expenseMap = {};

    transactions.forEach((item) => {
      if (item.type === "expense") {
        expenseMap[item.category] =
          (expenseMap[item.category] || 0) + Number(item.amount);
      }
    });

    return Object.entries(expenseMap).map(([name, value]) => ({
      name,
      value,
    }));
  }, [transactions]);

  const monthlyOverview = useMemo(() => {
    const monthlyMap = {};

    transactions.forEach((item) => {
      const date = new Date(item.date);
      const monthName = date.toLocaleString("default", { month: "short" });

      if (!monthlyMap[monthName]) {
        monthlyMap[monthName] = { month: monthName, income: 0, expense: 0 };
      }

      if (item.type === "income") {
        monthlyMap[monthName].income += Number(item.amount);
      } else {
        monthlyMap[monthName].expense += Number(item.amount);
      }
    });

    return Object.values(monthlyMap);
  }, [transactions]);

  const budgetGoals = useMemo(() => {
    return categoryBreakdown.map((item) => ({
      category: item.name,
      spent: item.value,
      limit: item.value + 5000,
      progress: item.value ? Math.min((item.value / (item.value + 5000)) * 100, 100) : 0,
    }));
  }, [categoryBreakdown]);

  const insightCards = useMemo(() => {
    const topExpenseCategory =
      categoryBreakdown.length > 0
        ? [...categoryBreakdown].sort((a, b) => b.value - a.value)[0]
        : null;

    return [
      {
        title: "Current Balance",
        value: `₹${totals.balance.toLocaleString()}`,
        subtitle: "Available after all tracked transactions",
      },
      {
        title: "Top Expense Category",
        value: topExpenseCategory ? topExpenseCategory.name : "No data",
        subtitle: topExpenseCategory
          ? `₹${topExpenseCategory.value.toLocaleString()} spent`
          : "Add some expenses to see insights",
      },
      {
        title: "Monthly Status",
        value: monthlyReport?.financialStatus || "No report",
        subtitle:
          monthlyReport?.message || "Monthly summary will appear here",
      },
    ];
  }, [totals, categoryBreakdown, monthlyReport]);

  const value = {
    transactions,
    totals,
    monthlyReport,
    loading,
    error,
    fetchTransactions,
    fetchDashboardSummary,
    fetchMonthlyReport,
    addTransaction,
    updateTransaction,
    deleteTransaction,
    monthlyOverview,
    categoryBreakdown,
    budgetGoals,
    insightCards,
  };

  return (
    <FinanceContext.Provider value={value}>{children}</FinanceContext.Provider>
  );
};

export const useFinance = () => {
  const context = useContext(FinanceContext);
  if (!context) {
    throw new Error("useFinance must be used within FinanceProvider");
  }
  return context;
};