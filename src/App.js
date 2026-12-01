import { useEffect, useState } from "react";
import ExpenseForm from "./components/ExpenseForm";
import ExpenseList from "./components/ExpenseList";
import "./App.css";

function App() {
  // Load expenses safely from localStorage.
  const [expenses, setExpenses] = useState(() => {
    try {
      const savedExpenses = localStorage.getItem("DailyVault");

      if (!savedExpenses) {
        return [];
      }

      const parsedExpenses = JSON.parse(savedExpenses);

      return Array.isArray(parsedExpenses) ? parsedExpenses : [];
    } catch (error) {
      console.error("Unable to load saved expenses:", error);
      return [];
    }
  });

  const [selectedCategory, setSelectedCategory] = useState("All");

  // Save expenses safely to localStorage.
  useEffect(() => {
    try {
      localStorage.setItem(
        "DailyVault",
        JSON.stringify(expenses)
      );
    } catch (error) {
      console.error("Unable to save expenses:", error);
    }
  }, [expenses]);

  function addExpense(newExpense) {
    const expenseWithId = {
      ...newExpense,
      id: Date.now()
    };

    setExpenses((previousExpenses) => [
      ...previousExpenses,
      expenseWithId
    ]);
  }

  function deleteExpense(id) {
    setExpenses((previousExpenses) =>
      previousExpenses.filter((expense) => expense.id !== id)
    );
  }

  const totalAmount = expenses.reduce((total, expense) => {
    return total + expense.amount;
  }, 0);

  const visibleExpenses =
    selectedCategory === "All"
      ? expenses
      : expenses.filter(
          (expense) => expense.category === selectedCategory
        );

  return (
    <main className="container">
      <header className="page-header">
        <p className="eyebrow">DAILY MONEY TRACKER</p>
        <h1>DailyVault</h1>
        <p className="subtitle">
          Keep a simple record of your expenses.
        </p>
      </header>

      <section className="summary-card" aria-live="polite">
        <p>Total expenses</p>
        <h2>₹{totalAmount.toFixed(2)}</h2>
        <span>
          {expenses.length}{" "}
          {expenses.length === 1 ? "entry" : "entries"}
        </span>
      </section>

      <section className="panel">
        <h2 className="section-title">Add an expense</h2>
        <ExpenseForm onAddExpense={addExpense} />
      </section>

      <section className="panel">
        <div className="list-heading">
          <h2 className="section-title">Expense history</h2>

          <label className="filter-label">
            Category
            <select
              value={selectedCategory}
              onChange={(event) =>
                setSelectedCategory(event.target.value)
              }
            >
              <option value="All">All</option>
              <option value="Food">Food</option>
              <option value="Travel">Travel</option>
              <option value="Shopping">Shopping</option>
              <option value="Bills">Bills</option>
              <option value="Other">Other</option>
            </select>
          </label>
        </div>

        <ExpenseList
          expenses={visibleExpenses}
          onDeleteExpense={deleteExpense}
        />
      </section>

      <footer className="footer">
        Built with React, JavaScript and CSS.
      </footer>
    </main>
  );
}

export default App;