import { formatCurrency, formatDate } from "../utils/formatters";
import "./TransactionList.css";

const TransactionList = ({
  transactions,
  onEdit,
  onDelete,
  deletingId,
  showViewAll = false,
  showActions = true,
}) => {
  return (
    <div className="transaction-panel panel">
      <div className="panel-header">
        <div>
          <p className="eyebrow">Recent activity</p>
          <h3>Latest transactions</h3>
        </div>
        {showViewAll && <button className="text-btn">View all</button>}
      </div>

      <div className="transaction-list">
        {transactions.length === 0 ? (
          <p className="transaction-empty">No transactions found yet.</p>
        ) : (
          transactions.map((transaction) => {
            const transactionId = transaction._id || transaction.id;

            return (
              <div key={transactionId} className="transaction-item">
                <div className="transaction-left">
                  <h4 className="transaction-title">{transaction.title}</h4>
                  <p className="transaction-meta">
                    {transaction.category} • {formatDate(transaction.date)}
                  </p>
                  <small className="transaction-note">
                    {transaction.note || "No note added"}
                  </small>
                </div>

                <div className="transaction-right">
                  <strong
                    className={`transaction-amount ${
                      transaction.type === "income" ? "income" : "expense"
                    }`}
                  >
                    {transaction.type === "income" ? "+" : "-"}
                    {formatCurrency(transaction.amount)}
                  </strong>

                  {showActions && (
                    <div className="transaction-actions">
                      <button
                        className="transaction-btn edit-btn"
                        onClick={() => onEdit?.(transaction)}
                        type="button"
                      >
                        Edit
                      </button>

                      <button
                        className="transaction-btn delete-btn"
                        onClick={() => onDelete?.(transactionId)}
                        type="button"
                        disabled={deletingId === transactionId}
                      >
                        {deletingId === transactionId ? "Deleting..." : "Delete"}
                      </button>
                    </div>
                  )}
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
};

export default TransactionList;