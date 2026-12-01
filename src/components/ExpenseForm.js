import { useState } from "react";

function getTodayDate() {
  const today = new Date();
  const year = today.getFullYear();
  const month = String(today.getMonth() + 1).padStart(2, "0");
  const day = String(today.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
}

function ExpenseForm({ onAddExpense }) {
  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState("Food");
  const [date, setDate] = useState(getTodayDate());
  const [error, setError] = useState("");

  function handleSubmit(event) {
    event.preventDefault();

    const numericAmount = Number(amount);

    if (
      title.trim() === "" ||
      amount === "" ||
      numericAmount <= 0 ||
      !date
    ) {
      setError("Please enter valid expense details.");
      return;
    }

    onAddExpense({
      title: title.trim(),
      amount: numericAmount,
      category,
      date
    });

    setTitle("");
    setAmount("");
    setCategory("Food");
    setDate(getTodayDate());
    setError("");
  }

  return (
    <form className="expense-form" onSubmit={handleSubmit}>
      <label>
        Expense name
        <input
          type="text"
          value={title}
          onChange={(event) => setTitle(event.target.value)}
          placeholder="Example: Lunch"
        />
      </label>

      <label>
        Amount (₹)
        <input
          type="number"
          min="0.01"
          step="0.01"
          value={amount}
          onChange={(event) => setAmount(event.target.value)}
          placeholder="Example: 150"
        />
      </label>

      <label>
        Category
        <select
          value={category}
          onChange={(event) => setCategory(event.target.value)}
        >
          <option value="Food">Food</option>
          <option value="Travel">Travel</option>
          <option value="Shopping">Shopping</option>
          <option value="Bills">Bills</option>
          <option value="Other">Other</option>
        </select>
      </label>

      <label>
        Expense Date
        <input
          type="date"
          value={date}
          onChange={(event) => setDate(event.target.value)}
          required
        />
      </label>

      {error && <p className="error-message">{error}</p>}

      <button className="primary-button" type="submit">
        Add expense
      </button>
    </form>
  );
}

export default ExpenseForm;