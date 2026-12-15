function SummaryCards({ transactions }) {

  const income = transactions
    .filter(t => t.type === 'income')
    .reduce((total, t) => total + t.amount, 0)

  const expenses = transactions
    .filter(t => t.type === 'expense')
    .reduce((total, t) => total + t.amount, 0)

  const savings = income - expenses

  return (
    <div className="summary-cards">

      <div className="summary-card savings">
        <p>Total Savings</p>
        <h2>₹{savings.toLocaleString('en-IN')}</h2>
        <span>Your available balance</span>
      </div>

      <div className="summary-card income">
        <p>Total Income</p>
        <h2>₹{income.toLocaleString('en-IN')}</h2>
        <span>Money received</span>
      </div>

      <div className="summary-card expenses">
        <p>Total Expenses</p>
        <h2>₹{expenses.toLocaleString('en-IN')}</h2>
        <span>Money spent</span>
      </div>

    </div>
  )
}

export default SummaryCards