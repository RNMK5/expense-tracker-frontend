import { useFinance } from "../context/FinanceContext";
import { formatCurrency } from "../utils/formatters";

const BudgetProgress = () => {
  const { budgetGoals } = useFinance();

  return (
    <div className="panel">
      <div className="panel-header">
        <div>
          <p className="eyebrow">Budget control</p>
          <h3>Category usage</h3>
        </div>
      </div>

      <div className="budget-list">
        {budgetGoals.map((item) => {
          const progress = Math.min((item.spent / item.limit) * 100, 100);

          return (
            <div key={item.category} className="budget-item">
              <div className="row-between">
                <h4>{item.category}</h4>
                <span>
                  {formatCurrency(item.spent)} / {formatCurrency(item.limit)}
                </span>
              </div>
              <div className="progress-track">
                <div
                  className="progress-fill"
                  style={{ width: `${progress}%` }}
                />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default BudgetProgress;