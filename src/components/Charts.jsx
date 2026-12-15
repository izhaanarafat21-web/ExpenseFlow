import {
  BarChart, Bar, XAxis, YAxis, Tooltip,
  PieChart, Pie, Cell, ResponsiveContainer, Legend
} from 'recharts'

function Charts({ transactions }) {

  const income = transactions
    .filter(t => t.type === 'income')
    .reduce((sum, t) => sum + t.amount, 0)

  const expenses = transactions
    .filter(t => t.type === 'expense')
    .reduce((sum, t) => sum + t.amount, 0)

  const barData = [
    { name: 'Income', amount: income },
    { name: 'Expenses', amount: expenses }
  ]

  const categories = ['Food', 'Shopping', 'Travel', 'Salary', 'Bills', 'Other']

  const pieData = categories.map(category => ({
    name: category,
    value: transactions
      .filter(t => t.type === 'expense' && t.category === category)
      .reduce((sum, t) => sum + t.amount, 0)
  })).filter(t => t.value > 0)

  const colors = ['#536d50', '#c88f70', '#b5bd8b',
    '#d9b77e', '#849c91', '#967d70']

  return (
    <div className="charts-grid">

      <div className="chart-card">
        <h2>Cash Flow</h2>
        <p>Income compared to expenses</p>

        <ResponsiveContainer width="100%" height={250}>
          <BarChart data={barData}>
            <XAxis dataKey="name" />
            <YAxis />
            <Tooltip />
            <Bar dataKey="amount" radius={[6, 6, 0, 0]}>
              <Cell fill="#536d50" />
              <Cell fill="#c88f70" />
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>

      <div className="chart-card">
        <h2>Where It Goes</h2>
        <p>Spending by category</p>

        {pieData.length === 0 ? (
          <p className="empty-message">No expenses yet.</p>
        ) : (
          <ResponsiveContainer width="100%" height={250}>
            <PieChart>
              <Pie data={pieData}
                dataKey="value"
                nameKey="name"
                innerRadius={55}
                outerRadius={85}>
                {pieData.map((item, index) => (
                  <Cell key={item.name}
                    fill={colors[index % colors.length]} />
                ))}
              </Pie>
              <Tooltip />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        )}
      </div>

    </div>
  )
}

export default Charts