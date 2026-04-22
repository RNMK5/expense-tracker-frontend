import { useMemo, useState } from "react";
import TransactionForm from "../components/TransactionForm";
import TransactionList from "../components/TransactionList";
import { useFinance } from "../context/FinanceContext";

const TransactionsPage = () => {
  const { transactions, loading, error, deleteTransaction } = useFinance();

  const [selectedTransaction, setSelectedTransaction] = useState(null);
  const [deletingId, setDeletingId] = useState(null);

  const [searchTerm, setSearchTerm] = useState("");
  const [typeFilter, setTypeFilter] = useState("all");
  const [categoryFilter, setCategoryFilter] = useState("all");

  const categories = useMemo(() => {
    const uniqueCategories = [
      ...new Set(transactions.map((item) => item.category).filter(Boolean)),
    ];
    return uniqueCategories.sort();
  }, [transactions]);

  const filteredTransactions = useMemo(() => {
    return transactions.filter((transaction) => {
      const matchesSearch =
        transaction.title?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        transaction.category?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        transaction.note?.toLowerCase().includes(searchTerm.toLowerCase());

      const matchesType =
        typeFilter === "all" ? true : transaction.type === typeFilter;

      const matchesCategory =
        categoryFilter === "all"
          ? true
          : transaction.category === categoryFilter;

      return matchesSearch && matchesType && matchesCategory;
    });
  }, [transactions, searchTerm, typeFilter, categoryFilter]);

  const handleEdit = (transaction) => {
    setSelectedTransaction(transaction);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleDelete = async (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this transaction?"
    );

    if (!confirmed) return;

    setDeletingId(id);
    const result = await deleteTransaction(id);

    if (!result.success) {
      alert(result.message || "Failed to delete transaction");
    }

    if (selectedTransaction?._id === id || selectedTransaction?.id === id) {
      setSelectedTransaction(null);
    }

    setDeletingId(null);
  };

  const clearEdit = () => {
    setSelectedTransaction(null);
  };

  const clearFilters = () => {
    setSearchTerm("");
    setTypeFilter("all");
    setCategoryFilter("all");
  };

  return (
    <section className="page-grid two-column">
      <TransactionForm
        selectedTransaction={selectedTransaction}
        clearEdit={clearEdit}
      />

      <div>
        <div className="panel transaction-filters-panel">
          <div className="panel-header">
            <div>
              <p className="eyebrow">Find transactions</p>
              <h3>Search and filters</h3>
            </div>
          </div>

          <div className="transaction-filters">
            <div className="filter-group filter-search">
              <label htmlFor="search">Search</label>
              <input
                id="search"
                type="text"
                placeholder="Search title, category, note..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>

            <div className="filter-group">
              <label htmlFor="typeFilter">Type</label>
              <select
                id="typeFilter"
                value={typeFilter}
                onChange={(e) => setTypeFilter(e.target.value)}
              >
                <option value="all">All</option>
                <option value="income">Income</option>
                <option value="expense">Expense</option>
              </select>
            </div>

            <div className="filter-group">
              <label htmlFor="categoryFilter">Category</label>
              <select
                id="categoryFilter"
                value={categoryFilter}
                onChange={(e) => setCategoryFilter(e.target.value)}
              >
                <option value="all">All categories</option>
                {categories.map((category) => (
                  <option key={category} value={category}>
                    {category}
                  </option>
                ))}
              </select>
            </div>

            <div className="filter-actions">
              <button
                type="button"
                className="secondary-btn"
                onClick={clearFilters}
              >
                Clear filters
              </button>
            </div>
          </div>

          <p className="filter-result-text">
            Showing <strong>{filteredTransactions.length}</strong> of{" "}
            <strong>{transactions.length}</strong> transactions
          </p>
        </div>

        {loading && <p className="info-text">Loading transactions...</p>}
        {error && <p className="error-text">{error}</p>}

        <TransactionList
          transactions={filteredTransactions}
          onEdit={handleEdit}
          onDelete={handleDelete}
          deletingId={deletingId}
        />
      </div>
    </section>
  );
};

export default TransactionsPage;