
import {
  Search,
  Trash2,
  TrendingUp,
  TrendingDown
} from "lucide-react";

function TransactionList({
  filteredTransactions,
  search,
  setSearch,
  filter,
  setFilter,
  categories,
  deleteTransaction
}) {
  return (
    <section
      className="dashboard-card transactions-section"
      id="transactions"
    >

      <div className="section-heading">
        <div>
          <h3>Recent Transactions</h3>
          <p>Manage your financial activities</p>
        </div>

        <span className="transaction-count">
          {filteredTransactions.length} Records
        </span>
      </div>

      {/* SEARCH AND FILTER */}

      <div className="filter-row">

        <div className="search-box">
          <Search size={18} />

          <input
            type="text"
            placeholder="Search transactions..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <select
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
          className="filter-select"
        >
          <option value="All">All Transactions</option>
          <option value="income">Income</option>
          <option value="expense">Expenses</option>

          {categories.map((cat) => (
            <option key={cat} value={cat}>
              {cat}
            </option>
          ))}
        </select>

      </div>

      {/* TRANSACTION TABLE */}

      <div className="table-wrapper">
        <table>

          <thead>
            <tr>
              <th>TRANSACTION</th>
              <th>CATEGORY</th>
              <th>DATE</th>
              <th>AMOUNT</th>
              <th>ACTION</th>
            </tr>
          </thead>

          <tbody>
            {filteredTransactions.length > 0 ? (
              filteredTransactions.map((item) => (
                <tr key={item.id}>

                  <td>
                    <div className="transaction-name">

                      <div
                        className={`transaction-icon ${item.type}`}
                      >
                        {item.type === "income"
                          ? <TrendingUp size={18} />
                          : <TrendingDown size={18} />
                        }
                      </div>

                      <div>
                        <strong>{item.title}</strong>
                        <small>{item.type}</small>
                      </div>

                    </div>
                  </td>

                  <td>
                    <span className="category-badge">
                      {item.category}
                    </span>
                  </td>

                  <td>{item.date}</td>

                  <td
                    className={
                      item.type === "income"
                        ? "income-text"
                        : "expense-text"
                    }
                  >
                    {item.type === "income" ? "+" : "-"}
                    ₹{Number(item.amount).toLocaleString("en-IN")}
                  </td>

                  <td>
                    <button
                      className="delete-btn"
                      onClick={() => deleteTransaction(item.id)}
                      title="Delete transaction"
                    >
                      <Trash2 size={17} />
                    </button>
                  </td>

                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="5" className="no-data">
                  No transactions found.
                </td>
              </tr>
            )}
          </tbody>

        </table>
      </div>

    </section>
  );
}

export default TransactionList;
