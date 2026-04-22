import { formatCurrency } from '../utils/formatters';

const StatCard = ({ title, amount, subtitle, accent }) => {
  return (
    <article className={`stat-card accent-${accent}`}>
      <div>
        <p>{title}</p>
        <h3>{formatCurrency(amount)}</h3>
      </div>
      <span>{subtitle}</span>
    </article>
  );
};

export default StatCard;
