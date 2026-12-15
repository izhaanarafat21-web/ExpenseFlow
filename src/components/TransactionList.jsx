import { useState } from 'react'

function TransactionList({ transactions, onEdit, onDelete }) {
    const [typeFilter, setTypeFilter] = useState('all')
const [categoryFilter, setCategoryFilter] = useState('all')
const [monthFilter, setMonthFilter] = useState('')

const filteredTransactions = transactions.filter(t => {
  return (
    (typeFilter === 'all' || t.type === typeFilter) &&
    (categoryFilter === 'all' || t.category === categoryFilter) &&
    (monthFilter === '' || t.date.startsWith(monthFilter))
  )
})

  return (
    <section className="transaction-section" id="transactions">

      <h2>Transaction History</h2>
      <p className="section-description">
        Keep track of every rupee.
      </p>
    
<div className="filters">

  <select value={typeFilter}
    onChange={e => setTypeFilter(e.target.value)}>
    <option value="all">All Types</option>
    <option value="income">Income</option>
    <option value="expense">Expense</option>
  </select>

  <select value={categoryFilter}
    onChange={e => setCategoryFilter(e.target.value)}>
    <option value="all">All Categories</option>
    <option>Food</option>
    <option>Shopping</option>
    <option>Travel</option>
    <option>Salary</option>
    <option>Bills</option>
    <option>Other</option>
  </select>

  <input type="month"
    value={monthFilter}
    onChange={e => setMonthFilter(e.target.value)}
  />

  <button className="reset-btn" onClick={() => {
    setTypeFilter('all')
    setCategoryFilter('all')
    setMonthFilter('')
  }}>
    Reset Filters
  </button>

</div>

      <div className="table-container">
        <table className="transaction-table">

          <thead>
            <tr>
              <th>Transaction</th>
              <th>Category</th>
              <th>Date</th>
              <th>Type</th>
              <th>Amount</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {filteredTransactions.map(t => (
              <tr key={t.id}>
                <td>{t.title}</td>
                <td>{t.category}</td>
                <td>{t.date}</td>
                <td>
                  <span className={`type-tag ${t.type}`}>
                    {t.type}
                  </span>
                </td>
                <td className={`amount-${t.type}`}>
                  {t.type === 'income' ? '+' : '-'}
                  ₹{t.amount.toLocaleString('en-IN')}
                </td>
             
             <td>
  <div className="action-buttons">

    <button className="edit-btn"
      onClick={() => onEdit(t)}>
      Edit
    </button>

    <button className="delete-btn"
      onClick={() => onDelete(t.id)}>
      Delete
    </button>

  </div>
</td>

              </tr>
            ))}
          </tbody>

        </table>
      </div>

      {filteredTransactions.length === 0 && (
        <p className="empty-message">
  No matching transactions found.
</p>
      )}

    </section>
  )
}

export default TransactionList