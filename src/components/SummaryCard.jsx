
import {
  Wallet,
  ArrowUpRight,
  ArrowDownRight
} from "lucide-react";

function SummaryCards({
  balance,
  totalIncome,
  totalExpense,
  formatCurrency
}) {
  const cards = [
    {
      title: "Total Balance",
      amount: balance,
      description: "Income minus expenses",
      icon: Wallet,
      color: "purple"
    },
    {
      title: "Total Income",
      amount: totalIncome,
      description: "Money received this month",
      icon: ArrowUpRight,
      color: "green"
    },
    {
      title: "Total Expenses",
      amount: totalExpense,
      description: "Money spent this month",
      icon: ArrowDownRight,
      color: "red"
    }
  ];

  return (
    <section className="summary-grid">
      {cards.map((card) => {
        const Icon = card.icon;

        return (
          <div className="summary-card" key={card.title}>
            <div className="card-top">
              <span>{card.title}</span>

              <div className={`card-icon ${card.color}`}>
                <Icon size={21} />
              </div>
            </div>

            <h2>{formatCurrency(card.amount)}</h2>

            <p>{card.description}</p>
          </div>
        );
      })}
    </section>
  );
}

export default SummaryCards;
