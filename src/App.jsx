
import { useState, useEffect, useMemo } from "react";

import Sidebar from "./components/Sidebar";
import Header from "./components/Header";
import SummaryCards from "./components/SummaryCard";
import ExpenseForm from "./components/ExpenseForm";
import TransactionList from "./components/TransactionList";
import Charts from "./components/Charts";

import "./App.css";

const categories = [
  "Food", "Shopping", "Travel", "Bills",
  "Entertainment", "Health", "Education",
  "Salary", "Freelance", "Other"
];

const today = new Date().toISOString().slice(0, 10);

const currentMonth = today.slice(0, 7);

const initialTransactions = [
  {
    id: 1,
    title: "Monthly Salary",
    amount: 35000,
    category: "Salary",
    type: "income",
    date: `${currentMonth}-01`
  },
  {
    id: 2,
    title: "Grocery Shopping",
    amount: 2500,
    category: "Food",
    type: "expense",
    date: `${currentMonth}-03`
  },
  {
    id: 3,
    title: "Internet Bill",
    amount: 999,
    category: "Bills",
    type: "expense",
    date: `${currentMonth}-05`
  },
  {
    id: 4,
    title: "Freelance Work",
    amount: 5000,
    category: "Freelance",
    type: "income",
    date: `${currentMonth}-08`
  },
  {
    id: 5,
    title: "Shopping",
    amount: 1800,
    category: "Shopping",
    type: "expense",
    date: `${currentMonth}-10`
  }
];

const formatCurrency = (amount) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0
  }).format(amount);

function App() {

  // Transaction state
  const [transactions, setTransactions] = useState(() => {
    try {
      const saved = localStorage.getItem("expenseTransactions");
      return saved !== null
        ? JSON.parse(saved)
        : initialTransactions;
    } catch {
      return initialTransactions;
    }
  });

  // Form state
  const [form, setForm] = useState({
    title: "",
    amount: "",
    category: "Food",
    type: "expense",
    date: today
  });

  // Filter states
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");

  const [selectedMonth, setSelectedMonth] =
    useState(currentMonth);

  const [menuOpen, setMenuOpen] = useState(false);

  // LocalStorage
  useEffect(() => {
    localStorage.setItem(
      "expenseTransactions",
      JSON.stringify(transactions)
    );
  }, [transactions]);

  // Monthly transaction filtering
  const monthlyTransactions = useMemo(() => {
    return transactions.filter((item) =>
      item.date.startsWith(selectedMonth)
    );
  }, [transactions, selectedMonth]);

  // Monthly income
  const totalIncome = monthlyTransactions
    .filter((item) => item.type === "income")
    .reduce((sum, item) => sum + Number(item.amount), 0);

  // Monthly expenses
  const totalExpense = monthlyTransactions
    .filter((item) => item.type === "expense")
    .reduce((sum, item) => sum + Number(item.amount), 0);

  // Remaining balance
  const balance = totalIncome - totalExpense;

  // Search and category filtering
  const filteredTransactions = monthlyTransactions.filter((item) => {
    const matchesSearch = item.title
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesFilter =
      filter === "All" ||
      item.category === filter ||
      item.type === filter;

    return matchesSearch && matchesFilter;
  });

  // Add transaction
  const handleSubmit = (e) => {
    e.preventDefault();

    if (
      !form.title.trim() ||
      !form.amount ||
      !Number.isFinite(Number(form.amount)) ||
      Number(form.amount) <= 0
    ) {
      alert("Please enter valid transaction details.");
      return;
    }

    const newTransaction = {
      ...form,
      id: Date.now(),
      title: form.title.trim(),
      amount: Number(form.amount)
    };

    setTransactions((prev) => [
      newTransaction,
      ...prev
    ]);

    setForm({
      title: "",
      amount: "",
      category: "Food",
      type: "expense",
      date: today
    });
  };

  // Delete transaction
  const deleteTransaction = (id) => {
    if (window.confirm("Delete this transaction?")) {
      setTransactions((prev) =>
        prev.filter((item) => item.id !== id)
      );
    }
  };

  // Pie chart data
  const categoryData = categories
    .filter((category) =>
      monthlyTransactions.some(
        (item) =>
          item.category === category &&
          item.type === "expense"
      )
    )
    .map((category) => ({
      name: category,
      value: monthlyTransactions
        .filter(
          (item) =>
            item.category === category &&
            item.type === "expense"
        )
        .reduce((sum, item) => sum + item.amount, 0)
    }));

  // Bar chart data
  const barData = [
    {
      name: "Selected Month",
      Income: totalIncome,
      Expenses: totalExpense
    }
  ];

  // Daily expense trend
  const dailyData = useMemo(() => {
    const [year, month] = selectedMonth.split("-").map(Number);

    const days = new Date(year, month, 0).getDate();

    return Array.from({ length: days }, (_, index) => {
      const day = String(index + 1).padStart(2, "0");
      const date = `${selectedMonth}-${day}`;

      const expense = monthlyTransactions
        .filter(
          (item) =>
            item.date === date &&
            item.type === "expense"
        )
        .reduce((sum, item) => sum + item.amount, 0);

      return { day, expense };
    });
  }, [monthlyTransactions, selectedMonth]);

  // CSV export
  const exportCSV = () => {
    const headers = [
      "Title", "Amount", "Category", "Type", "Date"
    ];

    const rows = transactions.map((item) => [
      item.title,
      item.amount,
      item.category,
      item.type,
      item.date
    ]);

    const escapeCSV = (value) =>
      `"${String(value).replace(/"/g, '""')}"`;

    const csvContent = [
      headers,
      ...rows
    ]
      .map((row) => row.map(escapeCSV).join(","))
      .join("\n");

    const blob = new Blob(
      ["\uFEFF" + csvContent],
      { type: "text/csv;charset=utf-8;" }
    );

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = "expense-report.csv";
    link.click();

    URL.revokeObjectURL(url);
  };

  // Selected month name
  const [year, month] = selectedMonth.split("-").map(Number);

  const monthName = new Date(year, month - 1)
    .toLocaleDateString("en-IN", {
      month: "long",
      year: "numeric"
    });

  return (
    <div className="app-container">

      <Sidebar
        menuOpen={menuOpen}
        setMenuOpen={setMenuOpen}
      />

      <main className="main-content" id="dashboard">

        <Header
          exportCSV={exportCSV}
          menuOpen={menuOpen}
          setMenuOpen={setMenuOpen}
          selectedMonth={selectedMonth}
          setSelectedMonth={setSelectedMonth}
        />

        <SummaryCards
          balance={balance}
          totalIncome={totalIncome}
          totalExpense={totalExpense}
          formatCurrency={formatCurrency}
        />

        <Charts
          categoryData={categoryData}
          barData={barData}
          dailyData={dailyData}
          formatCurrency={formatCurrency}
          monthName={monthName}
        />

        <ExpenseForm
          form={form}
          setForm={setForm}
          handleSubmit={handleSubmit}
          categories={categories}
        />

        <TransactionList
          filteredTransactions={filteredTransactions}
          search={search}
          setSearch={setSearch}
          filter={filter}
          setFilter={setFilter}
          categories={categories}
          deleteTransaction={deleteTransaction}
        />

        <footer>
          <p>
            © 2026 FinTrack. Personal Finance Management Dashboard.
          </p>
        </footer>

      </main>
    </div>
  );
}

export default App;
