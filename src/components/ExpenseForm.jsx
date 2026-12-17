
import { Plus } from "lucide-react";

function ExpenseForm({
  form,
  setForm,
  handleSubmit,
  categories
}) {
  const availableCategories = categories.filter((cat) =>
    form.type === "income"
      ? ["Salary", "Freelance", "Other"].includes(cat)
      : !["Salary", "Freelance"].includes(cat)
  );

  const handleTypeChange = (e) => {
    const type = e.target.value;

    setForm({
      ...form,
      type,
      category: type === "income" ? "Salary" : "Food"
    });
  };

  return (
    <section className="dashboard-card form-section">

      <div className="section-heading">
        <div>
          <h3>Add New Transaction</h3>
          <p>Record your income or expenses</p>
        </div>

        <div className="add-icon">
          <Plus />
        </div>
      </div>

      <form onSubmit={handleSubmit} className="expense-form">

        <div className="form-group">
          <label>Transaction Title</label>

          <input
            type="text"
            placeholder="e.g. Grocery Shopping"
            value={form.title}
            onChange={(e) =>
              setForm({ ...form, title: e.target.value })
            }
            required
          />
        </div>

        <div className="form-group">
          <label>Amount (₹)</label>

          <input
            type="number"
            min="0.01"
            step="0.01"
            placeholder="Enter amount"
            value={form.amount}
            onChange={(e) =>
              setForm({ ...form, amount: e.target.value })
            }
            required
          />
        </div>

        <div className="form-group">
          <label>Transaction Type</label>

          <select
            value={form.type}
            onChange={handleTypeChange}
          >
            <option value="expense">Expense</option>
            <option value="income">Income</option>
          </select>
        </div>

        <div className="form-group">
          <label>Category</label>

          <select
            value={form.category}
            onChange={(e) =>
              setForm({
                ...form,
                category: e.target.value
              })
            }
          >
            {availableCategories.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
        </div>

        <div className="form-group">
          <label>Date</label>

          <input
            type="date"
            value={form.date}
            onChange={(e) =>
              setForm({ ...form, date: e.target.value })
            }
            required
          />
        </div>

        <button type="submit" className="add-btn">
          <Plus size={18} />
          Add Transaction
        </button>

      </form>
    </section>
  );
}

export default ExpenseForm;
