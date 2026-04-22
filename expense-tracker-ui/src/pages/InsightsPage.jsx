import { useFinance } from "../context/FinanceContext";

const InsightsPage = () => {
  const { insightCards, monthlyReport } = useFinance();

  return (
    <section className="page-grid insights-grid">
      {insightCards.map((item) => (
        <article key={item.title} className="panel insight-card">
          <p className="eyebrow">Insight</p>
          <h3>{item.title}</h3>
          <h2>{item.value}</h2>
          <p>{item.subtitle}</p>
        </article>
      ))}

      <article className="panel insight-card wide-card">
        <p className="eyebrow">Monthly financial health</p>
        <h3>{monthlyReport?.financialStatus || "No analysis yet"}</h3>
        <p>
          {monthlyReport?.message ||
            "Add more transactions to generate better monthly insights and financial recommendations."}
        </p>
      </article>
    </section>
  );
};

export default InsightsPage;