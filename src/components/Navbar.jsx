function Navbar() {
  return (
    <nav className="navbar">
      <h1 className="logo">expenseflow.</h1>

      <div className="nav-links">
        <a href="#overview">Overview</a>
        <a href="#transactions">Transactions</a>
        <a href="#reports">Monthly Report</a>
      </div>

      <div className="profile">EF</div>
    </nav>
  )
}

export default Navbar