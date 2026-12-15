import MonthlyReport from './components/MonthlyReport'
import Charts from './components/Charts'
import TransactionList from './components/TransactionList'
import { useState, useEffect } from 'react'
import Navbar from './components/Navbar'
import SummaryCards from './components/SummaryCards'
import TransactionForm from './components/TransactionForm'
import './App.css'

function App() {
  const [showForm, setShowForm] = useState(false)
 const [transactions, setTransactions] = useState(() => {
  const saved = localStorage.getItem('transactions')
  return saved ? JSON.parse(saved) : []
})
  const [editingTransaction, setEditingTransaction] = useState(null)
 
  useEffect(() => {
  localStorage.setItem('transactions', JSON.stringify(transactions))
}, [transactions])

 function addTransaction(transaction) {
  if (editingTransaction) {
    setTransactions(prev =>
      prev.map(t =>
        t.id === transaction.id ? transaction : t
      )
    )
  } else {
    setTransactions(prev => [...prev, transaction])
  }

  closeForm()
}

function editTransaction(transaction) {
  setEditingTransaction(transaction)
  setShowForm(true)
}

function deleteTransaction(id) {
  if (window.confirm('Delete this transaction?')) {
    setTransactions(prev =>
      prev.filter(t => t.id !== id)
    )
  }
}

function closeForm() {
  setShowForm(false)
  setEditingTransaction(null)
}

  return (
    <div>
      <Navbar />

      <main className="dashboard" id="overview">

        <div className="dashboard-header">
          <div>
            <p className="subtitle">YOUR MONEY, IN FOCUS</p>
            <h1>Financial Overview</h1>
            <p className="description">
              A little progress every day adds up.
            </p>
          </div>

          <button className="add-btn"
            onClick={() => setShowForm(true)}>
            + Add Transaction
          </button>
        </div>

        <SummaryCards transactions={transactions} />
        <Charts transactions={transactions} />

<TransactionList

  transactions={transactions}
  onEdit={editTransaction}
  onDelete={deleteTransaction}
  
/>
<MonthlyReport transactions={transactions} />

        {showForm && (
  <TransactionForm
    onAdd={addTransaction}
    onClose={closeForm}
    editingTransaction={editingTransaction}
  />
)}

      </main>
    </div>
  )
}

export default App