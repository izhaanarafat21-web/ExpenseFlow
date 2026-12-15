import { useState } from 'react'

function TransactionForm({ onAdd, onClose, editingTransaction }) {
  const [title, setTitle] = useState(editingTransaction?.title || '')
  const [amount, setAmount] = useState(editingTransaction?.amount || '')
  const [type, setType] = useState(editingTransaction?.type || 'expense')
  const [category, setCategory] = useState(editingTransaction?.category || 'Food')
  const [date, setDate] = useState(editingTransaction?.date || '')
  function handleSubmit(e) {
  e.preventDefault()

  const transaction = {
    id: editingTransaction?.id || Date.now(),
    title,
    amount: Number(amount),
    type,
    category,
    date
  }

  onAdd(transaction)
}

  return (
    <div className="modal-overlay">
      <form className="transaction-form" onSubmit={handleSubmit}>

       <h2>
  {editingTransaction ? 'Edit Transaction' : 'Add Transaction'}
</h2>
        <p>Keep track of your money.</p>

        <label>Transaction Name</label>
        <input
          type="text"
          placeholder="e.g. Grocery shopping"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
        />

        <label>Amount (₹)</label>
        <input
          type="number"
          placeholder="0.00"
          min="0.01"
          step="0.01"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          required
        />

        <label>Transaction Type</label>
        <select value={type}
          onChange={(e) => setType(e.target.value)}>
          <option value="expense">Expense</option>
          <option value="income">Income</option>
        </select>

        <label>Category</label>
        <select value={category}
          onChange={(e) => setCategory(e.target.value)}>
          <option>Food</option>
          <option>Shopping</option>
          <option>Travel</option>
          <option>Salary</option>
          <option>Bills</option>
          <option>Other</option>
        </select>

        <label>Date</label>
        <input
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
          required
        />

        <div className="form-buttons">
          <button type="button" onClick={onClose}>
            Cancel
          </button>

          <button type="submit" className="add-btn">
  {editingTransaction ? 'Save Changes' : 'Save Transaction'}
</button>
        </div>

      </form>
    </div>
  )
}

export default TransactionForm