import { useEffect, useState } from "react";
import { useFinance } from "../context/FinanceContext";

const initialForm = {
  title: "",
  category: "Food",
  type: "expense",
  amount: "",
  date: new Date().toISOString().slice(0, 10),
  note: "",
  paymentMethod: "Cash",
};

const TransactionForm = ({ selectedTransaction, clearEdit }) => {
  const { addTransaction, updateTransaction, loading } = useFinance();
  const [formData, setFormData] = useState(initialForm);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    if (selectedTransaction) {
      setFormData({
        title: selectedTransaction.title || "",
        category: selectedTransaction.category || "Food",
        type: selectedTransaction.type || "expense",
        amount: selectedTransaction.amount || "",
        date: selectedTransaction.date
          ? new Date(selectedTransaction.date).toISOString().slice(0, 10)
          : new Date().toISOString().slice(0, 10),
        note: selectedTransaction.note || "",
        paymentMethod: selectedTransaction.paymentMethod || "Cash",
      });
    } else {
      setFormData(initialForm);
    }
  }, [selectedTransaction]);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setMessage("");
    setError("");

    const payload = {
      ...formData,
      amount: Number(formData.amount),
    };

    let result;

    if (selectedTransaction) {
      result = await updateTransaction(
        selectedTransaction._id || selectedTransaction.id,
        payload
      );
    } else {
      result = await addTransaction(payload);
    }

    if (result.success) {
      setMessage(
        selectedTransaction
          ? "Transaction updated successfully."
          : "Transaction saved successfully."
      );
      setFormData(initialForm);
      clearEdit?.();
    } else {
      setError(result.message || "Something went wrong.");
    }
  };

  const handleCancelEdit = () => {
    setFormData(initialForm);
    setMessage("");
    setError("");
    clearEdit?.();
  };

  return (
    <form className="panel form-panel" onSubmit={handleSubmit}>
      <div className="panel-header">
        <div>
          <p className="eyebrow">
            {selectedTransaction ? "Edit entry" : "Manual entry"}
          </p>
          <h3>{selectedTransaction ? "Edit transaction" : "Add transaction"}</h3>
        </div>
      </div>

      {message && <p className="success-text">{message}</p>}
      {error && <p className="error-text">{error}</p>}

      <div className="form-grid">
        <label>
          Title
          <input
            name="title"
            value={formData.title}
            onChange={handleChange}
            required
          />
        </label>

        <label>
          Category
          <select
            name="category"
            value={formData.category}
            onChange={handleChange}
          >
            <option>Food</option>
            <option>Rent</option>
            <option>Transport</option>
            <option>Shopping</option>
            <option>Bills</option>
            <option>Health</option>
            <option>Salary</option>
            <option>Freelance</option>
            <option>Other</option>
          </select>
        </label>

        <label>
          Type
          <select name="type" value={formData.type} onChange={handleChange}>
            <option value="expense">Expense</option>
            <option value="income">Income</option>
          </select>
        </label>

        <label>
          Amount
          <input
            type="number"
            name="amount"
            value={formData.amount}
            onChange={handleChange}
            required
            min="1"
          />
        </label>

        <label>
          Date
          <input
            type="date"
            name="date"
            value={formData.date}
            onChange={handleChange}
            required
          />
        </label>

        <label>
          Payment Method
          <select
            name="paymentMethod"
            value={formData.paymentMethod}
            onChange={handleChange}
          >
            <option>Cash</option>
            <option>UPI</option>
            <option>Credit Card</option>
            <option>Debit Card</option>
            <option>Net Banking</option>
            <option>Bank Transfer</option>
          </select>
        </label>

        <label className="full-width">
          Note
          <textarea
            name="note"
            value={formData.note}
            onChange={handleChange}
            rows="4"
          />
        </label>
      </div>

      <div className="form-actions">
        <button className="primary-btn full-btn" type="submit" disabled={loading}>
          {loading
            ? selectedTransaction
              ? "Updating..."
              : "Saving..."
            : selectedTransaction
            ? "Update transaction"
            : "Save transaction"}
        </button>

        {selectedTransaction && (
          <button
            className="secondary-btn full-btn"
            type="button"
            onClick={handleCancelEdit}
          >
            Cancel edit
          </button>
        )}
      </div>
    </form>
  );
};

export default TransactionForm;