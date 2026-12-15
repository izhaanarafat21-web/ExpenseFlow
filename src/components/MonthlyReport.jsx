import { useState } from 'react'
import SummaryCards from './SummaryCards'

function MonthlyReport({ transactions }) {

  const [month, setMonth] = useState(
    new Date().toISOString().slice(0, 7)
  )

  const monthlyTransactions = transactions.filter(
    t => t.date.startsWith(month)
  )

  return (
    <section className="monthly-report" id="reports">

      <div className="report-header">
        <div>
          <h2>Monthly Report</h2>
          <p>Understand your monthly financial progress.</p>
        </div>

        <input
          type="month"
          value={month}
          onChange={e => setMonth(e.target.value)}
          required
        />
      </div>

      <SummaryCards transactions={monthlyTransactions} />

    </section>
  )
}

export default MonthlyReport